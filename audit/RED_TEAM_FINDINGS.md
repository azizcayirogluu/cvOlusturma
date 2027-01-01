# Kariyol — Red Team Findings

## Tested Adversarial Vectors (`src/__tests__/security.test.ts`)

1. **SSRF & Scheme Confusion (`assertSafeExternalUrl`)**
   - Tested payloads: `http://localhost:3000`, `http://127.0.0.1:11434`, `http://[::1]:8080`, `http://0.0.0.0`, `http://169.254.169.254/latest/meta-data/`, `http://metadata.google.internal/`, `http://10.0.0.1`, `http://192.168.1.1`, `http://172.16.0.1`, `http://100.64.0.1`, `http://2130706433/`, `http://0x7f000001/`, `file:///etc/passwd`, `javascript:alert(1)`.
   - Initial test caught `file:///etc/passwd` passing because `https://` was blindly prepended when the URL did not start with `http(s)://`. Fixed immediately; all 14 payloads now throw `VALIDATION_ERROR (400)`.

2. **Upload Spoofing / SVG XSS**
   - Submitted `<svg onload=alert(1)></svg>` disguised as `image/png`.
   - Rejected by magic-byte validation (`validateJobMatchRequest` checks PNG/JPEG/WebP binary signatures).

3. **Prototype Pollution & Path Traversal**
   - Submitted JSON backup containing `"__proto__": {"polluted": true}`.
   - Initial test caught Zod stripping `__proto__` before `enforceImportLimits` ran. Moved `enforceImportLimits(decoded)` ahead of Zod parsing and added recursion depth guard (`depth > 16`). Now rejected with `INVALID_SCHEMA`.
   - Tested `../../etc/passwd`, `..\\..\\secret`, `%2e%2e%2fattack` in `safeFilename`: sanitized to `etcpasswd.pdf`, `secret.json`, `2e2e2fattack.pdf`.

4. **PDF URI XSS**
   - Tested `javascript:alert(1)`, `data:text/html,<script>alert(1)</script>`, `vbscript:msgbox(1)` in `getPdfExternalHref`: all return `undefined`. Valid `https://` links pass through.

5. **AI Consent Bypass**
   - Live `POST /api/ai/rewrite` with `consent: false` returns `403 CONSENT_REQUIRED`.
   - Unit tests confirm `rewrite`, `analyze`, and `job-match` all enforce explicit consent before touching the Gemini SDK.
