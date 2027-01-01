# Kariyol SEO keyword map

## Scope and evidence

This map uses the product's existing capabilities and observed page structure to
group search intent. No Search Console, Google Ads Keyword Planner, or paid SEO
tool data was available during this implementation. Search volumes, difficulty,
and ranking potential are therefore intentionally not estimated.

The site has one public Turkish-first landing URL. English UI text can be
selected on the same URL, but there are no independently crawlable English
routes. Keywords below are content guidance, not a claim that the page already
ranks for them.

## Turkish

| Topic / target query | Intent | Volume / competition | Target URL | Suggested use |
| --- | --- | --- | --- | --- |
| ücretsiz CV hazırlama, ücretsiz CV oluşturma | Create a CV without payment | Not measured | `/` | Main title, H1, introduction, primary CTA |
| online CV oluşturucu, CV hazırlama sitesi | Compare or use a web CV tool | Not measured | `/` | Description and product explanation |
| profesyonel CV şablonları, CV şablonları | Find a usable layout | Not measured | `/#templates` | Existing template gallery heading and labels |
| PDF CV hazırlama, CV'yi PDF indirme | Export a job-ready document | Not measured | `/` | Existing PDF feature explanation |
| ATS uyumlu CV, CV değerlendirme | Understand or improve CV fit | Not measured | `/` | Use qualified wording around optional AI analysis; do not promise an ATS pass |
| yapay zekâ ile CV metni geliştirme | Improve CV text with AI | Not measured | `/` | Explain the optional, consent-based Gemini workflow |
| CV verileri nerede saklanır, CV gizlilik bildirimi | Understand data handling | Not measured | `/privacy` | Privacy page and the landing page's privacy section |
| İngilizce CV hazırlama | Prepare a CV in English | Not measured | `/` | Existing language selector; explain that this is a client-side language option |

Not targeted as product capabilities: cover-letter generation and job-application
email generation are not present in the inspected application.

## English

| Topic / target query | Intent | Volume / competition | Target URL | Suggested use |
| --- | --- | --- | --- | --- |
| free CV builder, online CV builder | Create a CV in a browser | Not measured | `/` | English UI text only; no separate indexable English URL exists |
| CV templates, CV PDF download | Choose a format and export | Not measured | `/#templates`, `/` | Existing template gallery and PDF feature explanation |
| ATS-friendly CV, CV review | Improve a CV for applications | Not measured | `/` | Use careful wording; AI analysis is an aid, not a guarantee |
| AI CV writing improvement | Rewrite selected text | Not measured | `/` | Describe optional AI and its consent/data flow accurately |
| CV privacy and local storage | Understand browser-side storage | Not measured | `/privacy` | Existing privacy notice, translated client-side |

No separate English canonical, hreflang, or sitemap URL is emitted because an
English route does not exist. A dedicated `/en` route would require an approved
URL/content architecture change and is outside this implementation.
