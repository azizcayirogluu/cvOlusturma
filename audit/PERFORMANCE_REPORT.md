# Kariyol — Performance Report

## Measured Production Build Sizes (Previous Clean Build)
| Route | Route Size | First Load JS |
| --- | --- | --- |
| `/` (Landing) | ~10.0 kB | ~223 kB |
| `/dashboard` | ~57.4 kB | ~325 kB |
| `/cv/[id]` | ~39.3 kB | ~286 kB |
| `/settings` | ~6.6 kB | ~234 kB |
| `/api/ai/*` | 133 B | 103 kB |
| Shared JS | — | 103 kB |

## Live Gemini Model Latency Benchmarks
| Model | Result | Latency |
| --- | --- | --- |
| `gemini-3.5-flash-lite` | OK | **727 ms** |
| `gemini-2.5-flash` | OK | **3,963 ms** |
| `gemini-3.8-flash` | Timeout (`AbortError`) | >12,000 ms (replaced as default complex model) |

## Optimizations Verified
- `@react-pdf/renderer` is **lazily dynamically imported** only when the user clicks Download PDF.
- `CVCard` is wrapped in `React.memo`.
- All fonts (`Inter`, `Lora`, `Plus Jakarta Sans`) are self-hosted TTFs under `public/fonts/` with zero external network latency.
- Added automatic fallback (`generateWithFallback`) across Gemini fast/complex models on transient `503`/timeout errors.

## Note on Dev vs. Prod Speed
- `npm run dev` compiles routes on demand (first hit ~3.5–8.5s, subsequent hits ~40–60ms). Use `npm run build && npm run start` for production-speed navigation.
