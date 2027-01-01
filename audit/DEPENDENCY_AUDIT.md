# Kariyol — Dependency Audit (`npm audit --omit=dev`)

## Summary
- **Total vulnerabilities:** 3 (`0` critical, `2` high, `1` moderate, `0` low)

| Package | Severity | Direct | Available Fix | Notes |
| --- | --- | --- | --- | --- |
| `next` (`^15.2.0`) | Moderate | Yes | `next@16.5.3` (semver major) | Major upgrade deferred pending compatibility verification |
| `postcss` | High | No (transitive via `next`) | `next@16.5.3` (semver major) | Resolved with Next.js major upgrade |
| `zod` (`^3.24.2`) | High | Yes | `zod@4.6.7` (semver major) | Major upgrade deferred due to breaking v4 schema API changes |

## Hygiene Notes
- Removed unused files (`empty-state.tsx`, `feature-slider.tsx`, `feature-slider.test.tsx`, `separator.tsx`, `local-ai-settings.tsx`, `gemini-ai-settings.tsx`).
- No deprecated `OLLAMA` or unused AI packages remain; official `@google/genai` SDK is installed.
- Recommend planning a dedicated migration PR for `next@16` + `zod@4` after confirming `@react-pdf/renderer` and `eslint-config-next` compatibility.
