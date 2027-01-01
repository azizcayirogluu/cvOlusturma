# Kariyol — UI/UX & Responsive Report

## Fixes Applied
- **Landing Dark Mode Contrast:** Fixed privacy section (`bg-primary text-primary-foreground` inverted to light-on-light in dark mode); changed to `bg-[#122B45] text-white dark:bg-[#0D1E31] dark:border-y dark:border-border`.
- **Dashboard Layout Balance:** Replaced sparse full-width CV rows with a responsive 3-column (desktop) / 2-column (tablet) / 1-column (mobile) card grid with prominent A4 live thumbnails, search, language/template/completion filters, sorting, and delete confirmation dialog.
- **Width Consistency:** Unified `AppShell`, Dashboard, and Settings containers to `max-w-[1360px] px-4 sm:px-6 lg:px-8`.
- **Dark Mode Surfaces:** Replaced hardcoded `bg-[#F4F7FA]` thumbnail stages with theme-aware `bg-muted/45 dark:bg-background/70`.
- **Skills Form Cleanup:** Removed repetitive per-row AI buttons and aligned add/edit controls cleanly.
- **Line Breaks Parity:** Added `whitespace-pre-line` to all 10 live preview templates.
- **Template Variety:** Expanded from 6 to **10 distinct templates** (`ATS Classic`, `Modern Professional`, `Executive`, `Minimal`, `Creative`, `Academic`, `Corporate`, `Timeline`, `Nordic`, `Compact`).
- **Mobile Overflow Guards:** Flexible filter selects on Dashboard, `h-[88dvh]` preview modal, compact editor title truncation, `overflow-x-hidden` on landing `<main>`, `translate="no"` on `TR`/`EN` switcher.
- **Terminology:** Updated `"Profesyonel Özet"` → `"Özet"` across UI, CV labels, and AI prompt.

## Unverified Visual Check
- Headless/live Chrome screenshot capture (`320px–1920px`) could not run in this environment because Chrome remote debugging (`DevToolsActivePort`) was unavailable.
