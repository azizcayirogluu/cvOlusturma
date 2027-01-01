# English Localization Audit

## 1. Files Reviewed

- `src/lib/i18n/ui.ts` — shared interface strings for the dashboard, editor, settings, dialogs, and notifications.
- `src/lib/i18n/cv-labels.ts` — labels rendered in CV previews and PDFs.
- `src/components/landing/kariyol-landing.tsx` — landing-page content and CV preview.
- `src/lib/templates.ts` — template names, tags, and descriptions used in the gallery and creation dialog.
- Dashboard components: `dashboard-client.tsx`, `kariyol-ai-section.tsx`, `cv-card.tsx`, `create-cv-dialog.tsx`, `preview-cv-dialog.tsx`, `rename-cv-dialog.tsx`, and `template-gallery-section.tsx`.
- Editor components and forms, including `editor-client.tsx`, `preview-pane.tsx`, section navigation, AI dialogs, and section forms.
- `src/components/settings/settings-client.tsx`, `src/components/layout/app-shell.tsx`, shared dialog components, and PDF download/localization paths.
- `src/lib/sample-data.ts`, `src/lib/ai/errors.ts`, `src/lib/ai/providers/gemini.ts`, and `src/__tests__/i18n-isolation.test.ts`.

## 2. English Text Changes

### `src/lib/i18n/ui.ts`

| Previous English                                                                                                                   | Updated English                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `Manage your resumes.`                                                                                                             | `Manage your CVs.`                                                                                                   |
| `Strictly local`                                                                                                                   | `Fully local`                                                                                                        |
| `No accounts, no cloud database, and zero tracking. Every resume stays exclusively inside your browser's local IndexedDB storage.` | `No accounts, cloud database, or tracking. Every CV stays in your browser's IndexedDB storage.`                      |
| `Updated`                                                                                                                          | `Last edited:`                                                                                                       |
| `Complete`                                                                                                                         | `Completion`                                                                                                         |
| `Review your A4 document as you type and export multi-page, Turkish-ready PDF resumes locally with a single click.`                | `Preview your A4 document as you type, then export a multi-page CV PDF with Turkish character support in one click.` |
| `Independent TR / EN`                                                                                                              | `Independent TR / EN support`                                                                                        |
| `Independent Languages`                                                                                                            | `Independent Language Support`                                                                                       |
| `Export all resumes as a JSON file or restore a previous local backup.`                                                            | `Export all CVs as a JSON file or restore a previous local backup.`                                                  |
| `Zero accounts, cloud sync, analytics, or advertising SDKs.`                                                                       | `No user accounts, cloud sync, or tracking code.`                                                                    |
| `Every resume stored in this browser will be permanently removed...`                                                               | `Every CV stored in this browser will be permanently removed...`                                                     |

### `src/components/landing/kariyol-landing.tsx`

| Previous English                                                                                                                 | Updated English                                                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `Open app` (header action)                                                                                                       | `Start building your CV`                                                                                                            |
| `A clear, private start for your career`                                                                                         | `A simple, secure start to your career`                                                                                             |
| `A good CV opens doors.`                                                                                                         | `Tell your career story the right way.`                                                                                             |
| `Create your CV`                                                                                                                 | `Create a free CV`                                                                                                                  |
| Preview location `İstanbul`                                                                                                      | `Istanbul, Turkey`                                                                                                                  |
| `Professional Templates` / `Layouts built for distinct roles`                                                                    | `Professional Templates` / `Layouts for different industries and roles`                                                             |
| `Sharp typography, full Turkish character support, clickable links, and seamless multi-page flow.`                               | `Full support for Turkish characters, clickable contact links, and a seamless multi-page PDF.`                                      |
| `Responsive Everywhere`                                                                                                          | `Mobile, Tablet & Desktop Ready`                                                                                                    |
| `Let your experience lead.`                                                                                                      | `Let your experience stand out.`                                                                                                    |
| `Turn existing experience into clearer, role-focused statements. AI only runs when you explicitly ask and approve data sharing.` | `Use your existing details to create clearer, measurable statements tailored to your target role. AI runs only with your approval.` |
| `ATS readiness`                                                                                                                  | `ATS compatibility`                                                                                                                 |
| `Export all your resumes into a single JSON file...`                                                                             | `Export all your CVs in a single JSON file...`                                                                                      |
| `Your resume, under your control.`                                                                                               | `Your CV, under your control.`                                                                                                      |
| `All resumes stay solely inside your browser’s IndexedDB storage. Kariyol has no mandatory account or cloud database.`           | `All CVs stay in your browser’s IndexedDB storage. Kariyol has no user accounts or cloud database.`                                 |
| `Get your next step ready.`                                                                                                      | `Take the first step in your career.`                                                                                               |
| `Launch your free, privacy-first CV workspace in seconds — no sign-up required.`                                                 | `Open your free CV workspace and start building your CV — no account required.`                                                     |
| `Open app` (final CTA)                                                                                                           | `Open your workspace`                                                                                                               |

### Other Files

- `src/lib/templates.ts`: the Corporate tag changed from `Corporate` to `Professional` and the Timeline tag from `Timeline` to `Career Path`, avoiding duplicated template name/tag pairs while retaining their meaning.
- `src/components/dashboard/kariyol-ai-section.tsx`: `Analyze your resume...` changed to `Analyze your CV...` to keep CV terminology consistent.

## 3. Missing English Translations

No missing English values were found in the reviewed translation table or language-conditional user-facing strings. The scanned editor, dashboard, settings, template gallery, AI, and PDF paths provide English text.

## 4. Hardcoded English

These English strings remain hardcoded as accessibility labels or shared product terminology: `Main navigation`, `Close`, `CV preview`, and `Kariyol home`. They are correct in the English interface but are not localized in the Turkish interface; they were left unchanged to honor the English-only scope. Product/template names and standard terms such as `Kariyol AI`, `ATS`, `PDF`, `JSON`, `LinkedIn`, and `GitHub` are also intentionally shared.

The remaining `Resume` occurrence in the reviewed interface copy is `Resume auto-advance`, where “resume” is a verb meaning “continue,” not a CV/resume terminology variant.

## 5. Turkish Text Preservation

- No Turkish UI string values were rewritten.
- The Turkish template tags remain unchanged.
- The landing-page preview now reads its location from the locale content. The Turkish value remains exactly `İstanbul`; the English value is `Istanbul, Turkey`.
- The dashboard AI text change affects only its English branch.
- Language switching was checked in both directions; the browser was returned to the Turkish landing page afterward.

## 6. Test Results

- `npm run typecheck` — passed.
- `npm run lint` — passed with no lint warnings or errors. The command emitted the existing `next lint` deprecation notice.
- `npm run test` — passed: 10 test files, 55 tests.
- Browser check on `http://localhost:3000`: landing page, dashboard, CV creation dialog, settings, and editor were inspected in English. A temporary sample CV was created to inspect editor labels, then deleted; the dashboard returned to its empty state.
- Production build was not run; the requested TypeScript, lint, and test checks were run while the local app on port 3000 remained available.

## 7. Remaining Issues

- The shared hardcoded accessibility labels listed above still appear in English when the Turkish interface is selected. Localizing those would require changing Turkish-facing behavior and was intentionally excluded.
- The editor’s sample CV used Turkish document content because the default CV language is independent of the interface language. The editor controls and labels were English; this is expected behavior, not a missing UI translation.
- No other unresolved English localization issue was found during this audit.
