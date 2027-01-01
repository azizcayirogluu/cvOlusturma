# Kariyol — Test Evidence

## Automated Suites (Vitest)
- `src/__tests__/ai-architecture.test.ts` — **6 passed**
- `src/__tests__/schema.test.ts` — **6 passed**
- `src/__tests__/settings-store.test.ts` — **2 passed**
- `src/__tests__/i18n-isolation.test.ts` — **3 passed**
- `src/__tests__/db.test.ts` — **8 passed**
- `src/__tests__/cv-store.test.ts` — **3 passed**
- `src/__tests__/pdf.test.tsx` — **14 passed** (all 10 templates TR/EN + clickable links + multi-page Turkish PDFs)
- `src/__tests__/forms.test.tsx` — **4 passed**
- `src/__tests__/dashboard.test.tsx` — **2 passed**
- `src/__tests__/security.test.ts` — **4 passed** (SSRF, image magic bytes, prototype pollution, filename traversal, PDF URI XSS)

**Total:** 10/10 test files, **52/52 tests passed**.

## Static Quality Checks
- `npm run typecheck` (`tsc --noEmit`): **0 errors**
- `npm run lint` (`next lint`): **0 warnings, 0 errors**

## Live Gemini Check (Node SDK)
- `gemini-3.5-flash-lite`: `OK` (`727 ms`)
- `gemini-2.5-flash`: `OK` (`3,963 ms`)
- `gemini-3.8-flash`: `AbortError` timeout (`>12,000 ms`) — replaced as default complex model.
- `POST /api/ai/rewrite` without consent: `HTTP 403`.
- LinkedIn URL fetch (`https://www.linkedin.com/jobs/view/...`): `HTTP 429` (blocked externally by LinkedIn; UI warns users to paste text or upload screenshot).

## Not Executed in This Environment
- Visual browser screenshot tests across 320px–1920px (`DevToolsActivePort` unavailable).
- Automated `axe-core` scan in a real browser.
