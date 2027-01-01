# Kariyol — Functional QA Report

## Verified Flows (Automated Tests)
- **Schema & Utilities (`src/__tests__/schema.test.ts` — 6 tests):** Sample TR/EN validation, 0% score for empty CVs and empty rows, email/URL validation, Turkish filename transliteration, `buildCVFilename` (`ad-soyad-kariyol.pdf`), date range formatting.
- **Database & Backup (`src/__tests__/db.test.ts` — 8 tests):** Create, list, rename, duplicate, delete, restore, settings persistence, JSON export/import round-trip, collision-safe IDs, invalid JSON/schema/version rejection.
- **Autosave Store (`src/__tests__/cv-store.test.ts` — 3 tests):** Debounced saves persisting to IndexedDB, race-condition safety when switching CVs, validation error surfacing + corrected retry.
- **Settings Store (`src/__tests__/settings-store.test.ts` — 2 tests):** Independent UI language, default CV language, and theme persistence.
- **i18n Isolation (`src/__tests__/i18n-isolation.test.ts` — 3 tests):** Zero Turkish characters/labels inside English CV labels and sample data.
- **Forms (`src/__tests__/forms.test.tsx` — 4 tests):** Personal info editing, accessible email/URL validation errors, quick skill addition, CreateCVDialog required title + independent language selection.
- **Dashboard 2.0 (`src/__tests__/dashboard.test.tsx` — 2 tests):** Empty state, AI status notice, all 10 template headings, populated CV grid, search + language filtering.
- **PDF Engine (`src/__tests__/pdf.test.tsx` — 14 tests):** All 10 templates generate valid `%PDF-` bytes in TR & EN, clickable contact/project/cert links, and multi-page Turkish content rendering.
- **AI Architecture (`src/__tests__/ai-architecture.test.ts` — 6 tests):** Consent gating, empty-input rejection, JSON parsing & fence stripping, safe error mapping, per-client rate limiting.

## Manual Fixes Applied During QA
- Added `whitespace-pre-line` to all 10 live preview templates so line breaks and bullet lines in description fields match the editor and PDF output.
- Added `formatSkillLabel` to all 10 live preview and 10 PDF templates so selected skill levels actually render (`SQL (İleri)` / `TypeScript (Expert)`).
- Redesigned `SkillsForm` to remove cluttered per-row AI buttons and align inputs/controls cleanly.
- Changed PDF filename format to `ad-soyad-kariyol.pdf`.
