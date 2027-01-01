# Kariyol — Fixes Applied

1. **Security Headers (`next.config.ts`):** Added `CSP`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and disabled `X-Powered-By`.
2. **SSRF Hardening (`src/lib/ai/service.ts`):** Rejected non-HTTP(S) schemes before URL parsing, expanded blocked private/internal/metadata/integer/hex IP ranges, switched to `redirect: "manual"` (max 3 hops, re-validated each hop).
3. **Upload Magic-Byte Validation (`src/lib/ai/validator.ts`):** Verified binary file signatures for PNG, JPEG, and WebP before sending image payloads to Gemini.
4. **JSON Import Hardening (`src/lib/db.ts`):** Enforced recursion depth (`<=16`) and blocked `__proto__`, `constructor`, and `prototype` keys on raw decoded JSON **before** Zod parsing.
5. **Gemini Fallback & Timeout (`src/lib/ai/config.ts`, `src/lib/ai/providers/gemini.ts`):** Switched default complex model from timing-out `gemini-3.8-flash` to `gemini-2.5-flash` with `generateWithFallback`.
6. **Dashboard 2.0 & 10 Templates:** Rebuilt Dashboard with 3-column CV grid, filters, delete confirmation, Kariyol AI section, 10 template gallery, live preview line breaks (`whitespace-pre-line`), skill level rendering (`formatSkillLabel`), and `ad-soyad-kariyol.pdf` naming.
7. **Removed Dead Files & Ollama:** Deleted all legacy Ollama modules, unused dashboard components, and `separator.tsx`.
8. **Security Test Suite (`src/__tests__/security.test.ts`):** Added automated checks for SSRF, spoofed image uploads, prototype pollution, path traversal filenames, and PDF URI XSS.
