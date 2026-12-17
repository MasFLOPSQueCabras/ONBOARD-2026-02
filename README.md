# Más FLOPS que Cabras 🐐 — HPC Onboarding

Onboarding presentation, printable posters, and email invitations for **Más FLOPS que Cabras** (Student Supercomputing & HPC at Universidad de los Andes).

- **Live Slides:** [masflopsquecabras.github.io/ONBOARD-2026-02/](https://masflopsquecabras.github.io/ONBOARD-2026-02/)
- **Printable Posters:** [masflopsquecabras.github.io/ONBOARD-2026-02/posters/](https://masflopsquecabras.github.io/ONBOARD-2026-02/posters/)
- **Email Invitations:** [docs/email-guide.md](docs/email-guide.md)

## Commands

```bash
bun install          # Install locked dependencies (requires Bun 1.4.5 + Node 24)
bun run dev          # Start dev server (vp dev)
bun run build        # Build production bundle (vp build)
bun run preview      # Preview production build & Service Worker locally
bun run check        # Format, lint & type-check (vp check)
bun run check:unused # Detect unused files, exports & deps (Knip)
bun run email:dev    # Preview React Email templates (localhost:3000)
bun run email:build  # Export HTML & plain-text emails to emails/dist/
bun run test:e2e     # Build and run Playwright Chromium suite
```

First-time browser setup for E2E tests: `bunx --no-install playwright install chromium`.

## Key Files

- `src/config.ts` — public URLs, contact info, shared poster/email copy, and `INVITATION_DEFAULTS`.
- `src/data/hardware.ts` — verified hardware specs, sources, and `DSX_POD_SPECS`.
- `src/slides/` — 103 Reveal.js slides (`440px` mobile canvas / `1600×900` desktop & PDF).
- `src/posters/` — standalone Portrait & Landscape printable posters.
- `emails/MfqcInvitation.tsx` — React Email invitation template.

## Offline & Print

- **Opening order:** `title → navigation guide → QR (connect) → sections` (`↑/↓` within a section, `←/→` between sections, `Esc` for overview).
- **Export URLs:** `/?print-pdf` (103-page deck PDF), `/posters/` (Portrait), `/posters/?layout=landscape` (Landscape), and `?poster` / `#poster` (inline preview).
- **Offline mode:** the first visit caches all slides, posters, images, and bundled `.woff2` fonts via Service Worker. Updates activate on the next reload without interrupting open tabs.
