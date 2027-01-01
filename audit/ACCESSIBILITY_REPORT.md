# Kariyol — Accessibility Report

## Implemented Controls
- **Semantic HTML & Landmarks:** `<header>`, `<nav aria-label>`, `<main>`, `<footer>`, `<article>`, heading hierarchy (`h1` → `h2` → `h3`).
- **ARIA & Screen Readers:**
  - `role="status" aria-live="polite"` on editor autosave status.
  - `aria-invalid` and `aria-describedby` on email/URL validation errors (verified in `forms.test.tsx`).
  - `role="progressbar"` with `aria-valuemin`/`aria-valuemax`/`aria-valuenow` on CV completion bars.
  - `aria-label` on icon-only buttons, dropdown triggers, and filter controls.
  - `aria-current="page"` on active navigation links.
- **Keyboard & Focus:** Radix UI Dialog/AlertDialog/Select/DropdownMenu provide focus traps and Escape handling; visible focus rings (`focus-visible:ring-2`).
- **Reduced Motion:** Global `<MotionConfig reducedMotion="user">` wrapper in `AppProvider` and `useReducedMotion()` checks in Dashboard.

## Limitations
- Automated `axe-core` browser audit and manual VoiceOver/NVDA walkthrough were not executed because Chrome DevTools connection was unavailable.
