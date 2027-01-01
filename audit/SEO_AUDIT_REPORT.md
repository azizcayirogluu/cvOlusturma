# Kariyol SEO audit and implementation report

**Review date:** 2027-01-01  
**Primary production origin:** `https://kariyol.vercel.app`

## 1. Starting SEO state

- The App Router root had a generic brand title and short privacy-focused
  description; no `metadataBase`, canonical, social metadata, sitemap, or
  `robots.txt` route existed.
- Only the root and privacy page had metadata. Dashboard, settings, and dynamic
  CV editor pages had no explicit noindex directive.
- The root HTML language was Turkish. The app already updates `document.lang`
  from the saved UI language after hydration, but both UI languages share one
  URL.
- No structured data or generated social preview image existed.
- The main page already described the 10 templates, local IndexedDB storage,
  optional consent-gated Gemini processing, PDF export, and JSON backup.

## 2. Technical issues addressed

- Centralized the canonical origin in `src/lib/site.ts`. It defaults to the
  observed production origin and accepts an optional HTTPS origin through
  `NEXT_PUBLIC_SITE_URL`.
- Added distinct home and privacy canonicals and page-appropriate metadata.
- Marked dashboard, settings, and CV editor pages `noindex, nofollow`.
- Added API crawler rules and a sitemap containing only the two public pages.
  Workspace routes remain crawlable so search engines can see their noindex
  directives and remove them from indexes.
- Added `noindex` metadata and a disallow-all robots response for Vercel Preview
  deployments.
- Added a branded 1200×630 PNG social image at `public/og-image.png`, with an
  editable SVG source at `public/og-image.svg`. Key text and the resume preview
  are centered in a square-safe region for social apps that crop thumbnails.
- Added Organization, WebSite, and SoftwareApplication JSON-LD on the home page.
  No ratings, review counts, or user counts are asserted.
- Updated the landing H1 to state the actual CV creation purpose clearly.

## 3. Metadata and structured data

- Home: unique Turkish-first title/description, root canonical, Open Graph, and
  Twitter large-image metadata.
- Privacy: unique title/description and `/privacy` canonical.
- Private workspace pages: descriptive titles and explicit noindex directives.
- JSON-LD uses a shared production origin and escapes `<` before embedding.
  SoftwareApplication features reflect current implementation (10 templates,
  A4 preview, PDF, JSON backup, and optional AI assistance).
- No FAQPage schema was added: the current FAQ answers are initially collapsed
  and not present as visible initial page content.

## 4. Keyword strategy

See [SEO_KEYWORD_MAP.md](./SEO_KEYWORD_MAP.md). Groups are mapped to existing
pages and features only. Search-volume and competition data were not accessible
in this workspace, so no numerical estimates or ranking promises are included.
Cover-letter and job-application-email queries are excluded because those
features were not found in the product.

## 5. Sitemap and robots

- `sitemap.xml`: `/` and `/privacy` only. No user CV identifiers, dashboard,
  settings, or API URLs are listed. `lastModified` is omitted instead of
  fabricating timestamps.
- Production robots rules permit crawling HTML pages and disallow `/api/`.
  Dashboard, settings, and CV editor routes use `noindex, nofollow` metadata;
  leaving them crawlable allows crawlers to process those directives.
- Vercel Preview robots rules disallow all crawling; root metadata also marks
  Preview content noindex.
- Robots rules are crawler guidance, not an access-control mechanism.

## 6. Indexability and route classification

| Route | Classification | Indexing | Sitemap |
| --- | --- | --- | --- |
| `/` | Public landing page | Index / follow in production | Yes |
| `/privacy` | Public privacy notice | Index / follow in production | Yes |
| `/dashboard` | User workspace | Noindex / nofollow; crawlable to process directive | No |
| `/settings` | User preferences and local data controls | Noindex / nofollow; crawlable to process directive | No |
| `/cv/[id]` | User-specific CV editor | Noindex / nofollow; crawlable to process directive | No |
| `/api/ai/*` | JSON API endpoints | Disallowed in robots; not listed | No |
| Next.js 404/500 | Framework error handling | No custom SEO landing page added | No |

The default document language is Turkish. The UI can switch to English in the
browser, and the app updates the HTML `lang` attribute after hydration.
However, there are no separate English URLs or independently crawlable English
metadata. No hreflang links were invented; an English route strategy remains a
separate product/URL decision.

## 7. Domain and URL observations

On 2027-01-01, HTTP HEAD checks returned `200` from
`https://kariyol.vercel.app/`; `https://cv-olusturma.vercel.app/` redirected to
the Kariyol origin. The configured canonical default follows the final
production origin. Redirect-chain and domain ownership settings should be
rechecked if a custom domain is introduced.

## 8. Performance and Core Web Vitals

- No Lighthouse, CrUX, PageSpeed Insights, or field Core Web Vitals dataset was
  available during this source change. LCP, INP, CLS, FCP, and TTFB scores are
  therefore **not measured** and no performance improvement is claimed.
- The social image is served as a static public PNG; it requires no runtime
  image generation, external fetch, or new dependency.
- Landing page source inspection found the main preview is composed of UI elements;
  no `<img>`/`next/image` content image was found in the landing component.
- No LCP, INP, CLS, FCP, or TTFB values were inferred from HTTP status/headers.

## 9. Validation run

Final validation:

- `npm run typecheck`: **passed**. An initial run caught a Next.js App Router
  export constraint for a helper component in `page.tsx`; the helper was moved
  to a regular component module and the check passed on rerun.
- `npm run lint`: **passed**, no warnings or errors. Next.js emitted its existing
  notice that `next lint` is deprecated for Next.js 16.
- `npm test -- --run`: **passed**, 11 files / 60 tests.
- `npm run build`: **passed**, including generation of `robots.txt`,
  `sitemap.xml`, and static public image assets.
- Local production-server checks: `/`, `/privacy`, `/dashboard`, `/settings`,
  `/cv/example`, `/robots.txt`, `/sitemap.xml`, `/og-image.png`, and
  `/api/ai/status` returned HTTP 200; an unknown path returned HTTP 404.
- Generated HTML confirmed unique public page titles/canonicals, noindex on
  dashboard/settings/CV editor, home-page JSON-LD, and page-specific
  Twitter/Open Graph tags. The home page emits `og:locale=tr_TR`,
  `og:image=https://kariyol.vercel.app/og-image.png?v=2`, image width/height
  `1200×630`, and `twitter:card=summary_large_image`.
- `public/og-image.png` is a valid 1200×630 PNG; the production build serves it
  as `image/png`.
- The final Vercel deployment was checked at `https://kariyol.vercel.app`:
  `/`, `/privacy`, `/dashboard`, `/settings`, `/cv/example`, `/robots.txt`,
  `/sitemap.xml`, and `/og-image.png` returned HTTP 200; an unknown path
  returned HTTP 404. The deployed robots and sitemap content matched the
  intended rules, the personal routes had `noindex, nofollow`, and the landing
  HTML contained the canonical, JSON-LD, OG/Twitter metadata, and updated H1.
- CV create/edit persistence, JSON backup, PDF generation, and AI flows retain
  their existing test coverage; no product behavior was changed in those areas.

No changes were made to CV storage, PDF generation, JSON backup, or AI request
handling.

## 10. Unavailable or incomplete checks

- Google Search Console property ownership, indexing reports, URL inspection,
  and sitemap submission require the site owner's Google account.
- Search volumes and competition require a keyword data source/account and
  were not inferred.
- Real-user Core Web Vitals and multi-browser/mobile visual testing have not
  been measured here.
- Platform-specific WhatsApp, LinkedIn, Facebook Sharing Debugger, and X card
  preview/cache tools were not invoked. The public image, Open Graph fields,
  and Twitter large-image metadata were verified at the site level.
- Vercel Preview environment output should be confirmed after a Preview
  deployment; local production build validation cannot prove Vercel's
  environment values.

## 11. Google Search Console actions

1. Verify `https://kariyol.vercel.app/` as a URL-prefix or domain property.
2. Submit `https://kariyol.vercel.app/sitemap.xml`.
3. Use URL Inspection on `/` and `/privacy`, then request indexing if needed.
4. Review Page indexing and Core Web Vitals reports over time.
5. If the canonical domain changes, update `NEXT_PUBLIC_SITE_URL` in the
   deployment environment and verify redirects, canonicals, sitemap, and
   structured data before retiring the old hostname.

## 12. Suggested next steps

- Build a dedicated English route (for example `/en`) only after approving the
  URL and translation strategy.
- Connect Search Console and collect query/page data before expanding content.
- Run Lighthouse on mobile and desktop and measure field Core Web Vitals after
  the SEO deployment is live.
- Validate the JSON-LD with Schema.org Validator and Google Rich Results Test.
- Review the privacy/legal content with the responsible operator and counsel;
  SEO copy is not legal certification.
