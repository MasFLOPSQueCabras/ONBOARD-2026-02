# Más FLOPS que Cabras 🐐 — HPC Onboarding

Onboarding presentation, printable posters, and email invitations for **Más FLOPS que Cabras** (Student Supercomputing & HPC at Universidad de los Andes).

- **Live Slides:** [masflopsquecabras.github.io/ONBOARD-2026-02/](https://masflopsquecabras.github.io/ONBOARD-2026-02/)
- **Printable Posters:** [masflopsquecabras.github.io/ONBOARD-2026-02/posters/](https://masflopsquecabras.github.io/ONBOARD-2026-02/posters/)
- **Email Invitations:** [docs/email-guide.md](docs/email-guide.md)

## Commands

```bash
bun install
bun run dev
bun run build
bun run preview
bun run check        # Format, lint & type-check (Bun native)
bun run check:unused # Detect unused files, exports & deps (Knip)
bun run email:dev    # Preview React Email templates (localhost:3000)
bun run email:build  # Export HTML & plain-text emails to emails/dist/
bun run email:copy   # Export & copy ready-to-paste <body> HTML to clipboard
bun run test:e2e     # Build and run Playwright suite (Chromium, Firefox, WebKit)
```

First-time browser setup for E2E tests: `bunx --no-install playwright install chromium firefox webkit`.

## Structure

- `src/config.ts` — URLs, contact info, and shared copy.
- `src/data/hardware.ts` — hardware specs and sources.
- `src/slides/` — Reveal.js presentation slides.
- `src/posters/` — printable Portrait & Landscape posters.
- `emails/MfqcInvitation.tsx` — React Email invitation template.

## Export & Offline

- **PDF / Posters:** `/?print-pdf`, `/posters/`, `/posters/?layout=landscape`, or `?poster`.
- **Offline:** assets are cached automatically via Service Worker and update silently on reload.
