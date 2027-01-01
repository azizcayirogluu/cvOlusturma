# Kariyol — Security Audit

## Automated Static Pattern Scan (`src/`)
| Pattern | Result |
| --- | --- |
| `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write` | **0 matches** |
| `eval(`, `new Function` | **0 matches** |
| `NEXT_PUBLIC_` secret variables | **0 matches** |
| `console.log(` in `src/` | **0 matches** |
| Explicit `: any` / `as any` | **0 matches** |
| `ollama`, `11434`, `OLLAMA_ORIGINS` | **0 matches** |

## Findings Summary
| ID | Severity | Title | File | Status |
| --- | --- | --- | --- | --- |
| SEC-01 | **High** | Non-HTTP URI scheme bypass in SSRF parser (`file:///...` rewritten to `https://file:///...`) | `src/lib/ai/service.ts:44` | **Fixed & Tested** |
| SEC-02 | **High** | Prototype-pollution keys stripped by Zod before `enforceImportLimits` ran | `src/lib/db.ts:217` | **Fixed & Tested** |
| SEC-03 | **Medium** | Missing HTTP security headers (`CSP`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`) | `next.config.ts` | **Fixed** |
| SEC-04 | **Medium** | Image upload relied on client-declared MIME type without magic-byte verification | `src/lib/ai/validator.ts:163` | **Fixed & Tested** |
| SEC-05 | **Medium** | Redirect hop SSRF risk (`redirect: "follow"`) | `src/lib/ai/service.ts:102` | **Fixed** (`redirect: "manual"`, max 3 hops, re-validated) |
| SEC-06 | **Low** | In-memory rate limiter resets on restart / does not share state across instances | `src/lib/ai/rate-limit.ts` | **Open (Architectural note)** |
| SEC-07 | **Info** | IndexedDB is unencrypted at rest (standard browser storage behavior) | `src/lib/db.ts` | **Documented** |

## API Key Isolation
- `GEMINI_API_KEY` is read exclusively inside `src/lib/ai/config.ts` marked with `import "server-only"`.
- No client component reads or receives the key.
- `GET /api/ai/status` returns only `{ provider, configured, models }`.
- `.env.local` is ignored by `.gitignore`.
