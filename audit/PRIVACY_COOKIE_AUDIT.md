# Kariyol — Privacy, Cookie & Tracking Audit

## 1. Summary

The source review found no product-defined cookies, third-party browser trackers, analytics SDKs, advertising tags, service workers, or Cache Storage usage. A later check of the local **Next.js development** app found the script-readable `__next_hmr_refresh_hash__` cookie, set by Next.js's development hot-reloader; it is framework development state, not a Kariyol analytics or advertising identifier. The current page response did not include a `Set-Cookie` header. Production runtime cookie behavior was not verified. Kariyol does use browser storage for CVs and preferences, and optional AI features transmit user-selected content to Google Gemini through Kariyol's server-side API.

No cookie banner was added: the audited application has no optional cookie, analytics, or advertising category to accept or reject. This is not a legal determination that all browser storage is exempt from notice or consent requirements.

The Next.js command-line tool may send optional anonymous framework telemetry when a developer runs commands such as `next dev` or `next build`. This is separate from Kariyol's visitor-facing application. The production build for this audit used `NEXT_TELEMETRY_DISABLED=1`.

Privacy disclosures in the landing page, AI consent controls, dashboard, Settings, README, and the previous short audit note were corrected. The in-memory AI rate-limit buckets now expire periodically.

## 2. Scope and method

- Reviewed the app source, `package.json`, `package-lock.json`, Next.js configuration, settings/database code, AI client and server code, and existing privacy copy.
- Searched for cookie APIs, browser storage APIs, analytics/tracker packages and tags, service workers, caches, and network calls.
- Used the local app at `http://localhost:3000` and a separate `127.0.0.1` origin for browser checks. No real CV was created or sent to an AI provider.
- Checked the document cookie string, the local app response's `Set-Cookie` header, browser storage API names, and resource origins.
- The browser profile already had a `cvora-db` database (version 10) with zero saved CVs. This was not a pristine browser profile, so the test is not represented as a clean-profile first-visit test. Test preferences were restored to Turkish/system and the test theme key was removed.

## 3. Storage inventory

| Mechanism | Data and purpose | Retention / control | Classification |
| --- | --- | --- | --- |
| IndexedDB (`cvora-db` via Dexie) | `cvs` stores CV records: title, document language/template, profile and contact fields, optional photo data URL, summary, job-posting text, experience, education, skills, languages, certifications, projects, and custom sections. `settings` stores UI language, default CV language, theme, and update time. | Persists in the browser until the user clears local data/browser storage or the browser removes it. Settings offers a local clear action and JSON export/import. | First-party application storage; not an HTTP cookie. CVs can contain personal or sensitive information. No application-level encryption at rest is implemented. |
| `localStorage` (`theme`, from `next-themes`) | Selected light/dark/system theme. The app also keeps the theme preference in IndexedDB. | Persists until browser storage is cleared; changing the theme writes the key. | First-party preference storage; not an HTTP cookie or analytics identifier. |
| `sessionStorage` | No application use found. | N/A | None found. |
| HTTP cookies / third-party cookies | No product cookie API or cookie-setting code found. The local Next.js development client sets `__next_hmr_refresh_hash__` for HMR; no third-party cookie source was observed. The current page response had no `Set-Cookie` header. | The observed HMR cookie belongs to the development runtime. Production runtime and deployment infrastructure were not tested. | No product analytics/advertising cookie found. Do not interpret the development cookie as proof that production has no cookies. |
| Cache Storage / service worker | No Cache API use or service-worker registration found. | N/A | None found. The browser may still maintain its ordinary HTTP resource cache. |
| Server process memory | AI rate limiter keeps the request IP address (from `x-forwarded-for` or `x-real-ip`) and request timestamps in an in-process map. It is used to limit AI requests, not to build analytics profiles. | No disk/database persistence. Expired buckets are pruned every 60 seconds and when the map exceeds 500 entries; in a continuously running process, retention is bounded by the configured rate-limit window plus the cleanup interval. Serverless process lifecycle and host-level logs are outside this repository. | Operational rate-limiting data; not browser storage or a cookie. |
| User-initiated exports | JSON backups contain exported CVs and settings; PDF files are generated for download. | Files are saved by the browser to the user's chosen/default download location and remain under the user's control. | User-managed files, not app-managed browser storage. |

The app does not synchronize CVs to a Kariyol account or database. Local browser storage is not the same as encrypted storage: other code running under the same origin and users with access to the device/browser profile may be able to access it.

## 4. Network and third-party data flows

### Kariyol APIs

- AI status is requested from the same-origin `/api/ai/status` endpoint and contains no CV content.
- CV rewrite requests are sent to `/api/ai/rewrite`. They contain the selected field text, language/style, consent flag, and optional allowed context such as target role or job-posting text.
- Analysis and job-match requests send selected CV content sections. The builder excludes the structured profile/contact block and photo field, but it does not redact personal details that a user typed into free-text fields.
- Job matching can include user-provided job text or an image. With URL mode, the URL is sent to Kariyol's API and the server fetches the public job page; it validates redirects and blocks local/private host addresses. The fetched text is then used for the AI request.
- AI routes validate `consent: true`; client components also block submission until the relevant checkbox is selected. API responses use `Cache-Control: no-store`.
- Consent state is held in component memory, not persisted as a cookie or browser-storage preference. No live Gemini request was made during this audit.

### Google Gemini

When a user opts into an AI feature, selected content passes through Kariyol's server-side API to Google Gemini using the server-only `GEMINI_API_KEY`. The key is not intended for client-side exposure. Structured profile/contact fields are omitted, but text in CV fields or job-posting content may still contain personal information; the UI now warns users to review it before sending.

The exact provider processing/retention terms, processing location, contractual roles, and international-transfer mechanism cannot be established from this source tree. These need deployment- and provider-specific review before public operation.

### Other network activity

- No analytics, advertising, session replay, or third-party browser tracking SDK was found among the configured dependencies or app source.
- Fonts/assets are served locally. The browser resource-origin check for the Settings page observed only the local app origin.
- Next.js CLI telemetry is a separate developer-tool flow. Next.js documents anonymous framework/build usage information and provides `npx next telemetry disable` or `NEXT_TELEMETRY_DISABLED=1` to opt out. This is not Kariyol visitor analytics and does not describe a CV-data transfer.
- Hosting/CDN access logs, reverse-proxy logs, and their retention settings are not defined in this repository.

## 5. Purpose classification

- **CV editing and persistence:** IndexedDB is used to provide the core local CV editor and autosave. This is functional first-party storage.
- **User preferences:** IndexedDB stores language/theme settings; `next-themes` mirrors the selected theme in `localStorage`. These are preference mechanisms, not tracking cookies.
- **Analytics/performance measurement:** No Kariyol product analytics or performance-tracking integration was found.
- **Advertising/marketing:** No ad tags or marketing trackers were found.
- **Third-party services:** Google Gemini receives consented AI inputs. A job-posting site receives a server-side request only when a user submits a URL for AI matching.
- **Developer telemetry:** Next.js CLI telemetry may be sent when developers run framework commands; it is optional and can be disabled as documented above.

## 6. KVKK and regulatory considerations

This is a technical assessment, not legal advice. The official KVKK English translation states that the Turkish text prevails in case of differences.

- Law No. 6698 principles (Article 4), processing conditions (Article 5), domestic transfer (Article 8), international transfer (Article 9, amended in 2024), the information obligation (Article 10), data-subject rights (Article 11), and security obligations (Article 12) are relevant to a deployed service. Browser storage is not automatically a cookie, and its use does not by itself establish that explicit consent is always required.
- A deployment operator must determine the data controller/processor roles, legal basis, notice contents, retention, security measures, and how users can exercise their rights. The source tree does not identify the real operator/controller or provide a complete privacy notice with contact details.
- Sending CV data to Google Gemini may involve an international transfer. The applicable Article 9 condition/safeguard, transfer location, contractual terms, and any onward transfers require review. An in-product AI checkbox alone does not establish compliance with these requirements.
- CV free text can include special-category or other sensitive information. The app does not inspect or redact arbitrary text for such information; the user-facing AI notice now warns users to review content before sharing. The deployed service's handling of any such data requires particular legal and security review.
- The audited app has no cookie-based analytics or advertising. Therefore no cookie-category consent banner was added. The purpose and legal treatment of first-party IndexedDB/localStorage functionality should still be checked against current KVKK guidance and the facts of the deployment.
- Whether Law No. 5809 and electronic-communications rules apply depends on the service/operator and deployment. That applicability cannot be decided from this code alone.
- The KVKK Board decision index was reviewed as a reference point; no specific decision is asserted here as directly deciding this app's first-party storage. Counsel should verify current cookie guidance and any relevant Board interpretations for the actual deployment.

Official references:

- [Personal Data Protection Law No. 6698 (KVKK)](https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law)
- [KVKK Board decisions](https://www.kvkk.gov.tr/Icerik/5419/kurul-kararlari)
- [Next.js telemetry documentation](https://nextjs.org/telemetry)

## 7. Discrepancies and changes made

- Landing-page copy previously said CV data was never sent to Kariyol servers. It now distinguishes local CV storage from optional, consented AI requests that pass through Kariyol's API to Gemini.
- The prior AI explanation said only the relevant field was sent and implied contact information could never appear in a request. It now distinguishes omitted structured profile/contact fields from free text that may contain personal information, and identifies the Gemini and job-URL flows.
- Dashboard privacy claims now describe local CV storage and consented AI sharing separately.
- Settings now describes IndexedDB, the `next-themes` `localStorage` preference, app cookie/tracking status, AI provider flow, IP-based rate limiting, and the effect of clearing browser data.
- AI consent text now identifies Kariyol's server as an intermediary, explains URL fetching where applicable, and warns about personal data in free text.
- README privacy sections in Turkish and English now match the observed storage and network behavior and disclose separate developer CLI telemetry.
- The previous short `audit/PRIVACY_AUDIT.md` was corrected to remove its inaccurate claim that the app has no localStorage usage.
- AI rate-limit IP buckets now store their configured window and are pruned periodically, rather than retaining expired keys indefinitely below the previous cleanup threshold.
- No cookie banner or optional tracking category was introduced.

Changed files:

- `src/components/landing/kariyol-landing.tsx` — landing and FAQ privacy/AI disclosures in Turkish and English.
- `src/components/editor/ai-field-assistant.tsx` — rewrite-consent disclosure.
- `src/components/editor/ai-workspace-dialog.tsx` — analysis and job-match consent disclosures.
- `src/components/dashboard/dashboard-client.tsx` — dashboard privacy statement.
- `src/lib/i18n/ui.ts` — dashboard and Settings privacy copy; clear-data description.
- `src/lib/ai/rate-limit.ts` — periodic expiry for in-memory IP buckets.
- `src/__tests__/ai-architecture.test.ts` — expired rate-limit bucket test.
- `README.md` — privacy section in both languages and developer telemetry note.
- `audit/PRIVACY_AUDIT.md` — corrected summary pointing to this report.
- `audit/PRIVACY_COOKIE_AUDIT.md` — this detailed report.

## 8. Verification results

### Automated checks

| Check | Result |
| --- | --- |
| `npm run test` | Passed: 10 test files, 56 tests. AI consent rejection and expired rate-limit bucket tests passed. |
| `npm run typecheck` | Passed: `tsc --noEmit`. |
| `npm run lint` | Passed: no ESLint warnings/errors. Next.js reports that `next lint` is deprecated for a future major version. |
| `npm run build` | Passed: optimized Next.js production build completed. It ran from an isolated temporary copy so the active development server's `.next` output was not overwritten; telemetry was disabled for this build. Temporary files were removed. |

### Browser/runtime checks

- Local root response: HTTP 200; no `Set-Cookie` response header observed on the current request.
- `document.cookie` contained only `__next_hmr_refresh_hash__`, which is set by Next.js's development HMR client. No Kariyol-defined cookie or analytics identifier was found.
- At the initial browser check, `localStorage` and `sessionStorage` keys were empty; Cache Storage and service-worker registrations were empty. `cvora-db` existed in the reused browser profile and the Settings page showed zero saved CVs.
- Changing the UI language to English and theme to dark persisted in IndexedDB/localStorage after reload and appeared after hydration. Light theme also persisted after reload. Test settings were restored to Turkish/system and the local theme key removed.
- The Settings page's observed resource origins were limited to `http://127.0.0.1:3000`.
- No actual Google Gemini request, job-URL fetch, user-data deletion, mobile viewport check, or browser-process close/reopen was performed.

## 9. Scenario status

| Scenario | Result |
| --- | --- |
| First visit | No product cookie/optional tracking categories were found. The local development runtime sets a Next.js HMR cookie; production behavior was not verified. The browser run was not a pristine profile; see scope note. |
| Reject/accept optional categories | Not applicable: no optional analytics/advertising storage or consent categories are implemented. |
| Change preferences later | Language and theme changes persisted in the browser test. |
| Page refresh | Theme and language persisted after reload; hydration delay was observed. |
| Browser close/reopen | Not directly tested; IndexedDB persistence and page reload were verified. |
| Turkish/English | English selection persisted; test profile was restored to Turkish. |
| Light/dark theme | Both selections persisted after reload; profile was restored to system theme. |
| AI use without consent | Server validators reject requests with `consent: false`; confirmed by the test suite. No live provider request was made. |
| Mobile view | No cookie banner/preferences dialog exists, so there was no new consent UI to test. A separate mobile viewport audit was not performed for this task. |
| Clear local data | UI provides a clear/reset action and JSON backup path; no live browser data was deleted during this audit. |

## 10. Remaining risks and actions

1. Publish a complete privacy notice identifying the actual data controller, contact channel, purposes, legal bases, recipients, retention, user rights, and international-transfer details before public deployment.
2. Confirm Google Gemini's current processing terms, location, retention, contractual role, and the Article 9 transfer mechanism for the deployed service.
3. Confirm hosting/CDN/reverse-proxy logs and retention; the repository cannot establish those controls.
4. Keep AI copy clear that free-text content is not automatically redacted. Users should remove sensitive details before submitting.
5. Decide, with counsel, whether any first-party preference storage needs additional notice or consent in the actual jurisdiction/service setup. This audit does not conclude that all local storage is exempt.
6. Next.js CLI telemetry can be disabled per developer environment with `npx next telemetry disable` or `NEXT_TELEMETRY_DISABLED=1`; the existing development server's telemetry preference was not changed.
7. A fresh browser profile, full browser-process restart, mobile viewport, and consented AI-provider integration test remain unverified. No claim is made that those scenarios were physically tested.
