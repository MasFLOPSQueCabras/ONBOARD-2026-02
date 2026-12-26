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
bun run test:unit    # Check viewport boundaries and email rendering
bun run test:e2e     # Build and run Playwright suite (Chromium, Firefox, WebKit)
```

First-time local browser setup (outside the container): `bunx --no-install playwright install chromium firefox webkit`.

## Container (Reproducible Dev & CI)

Use the prebuilt multi-arch image (`ghcr.io/masflopsquecabras/onboard-2026-02/dev`) with Podman or Docker — Chromium, Firefox, WebKit, and Bun are pre-installed:

```bash
podman compose up dev      # Dev server (http://localhost:5173)
podman compose up preview  # Production preview (http://localhost:4173/ONBOARD-2026-02/)
podman compose up email    # Email preview (http://localhost:3000)
podman compose run --rm ci # Checks, unit tests, email build and E2E across 3 browsers
```

Works identically with `docker compose` or via `.devcontainer/devcontainer.json`.

## Investigating Playwright retries

CI retries a failing test once. A recovered failure produces a warning and keeps the browser job green. Download `playwright-traces-<browser>` from the workflow run for the first failure screenshot (when available) and the retry trace. Artifacts expire after seven days.

To repeat the two WebKit architecture checks locally without retries, run:

```bash
bun run build
bunx --no-install playwright test tests/architecture.spec.ts --project=webkit --retries=0 --repeat-each=20 -g 'architecture fragments|diagram motion'
```

## Structure

- `src/config.ts` — URLs, contact info, and shared copy.
- `src/data/hardware.ts` — hardware specs and sources.
- `src/slides/` — Reveal.js presentation slides.
- `src/posters/` — printable Portrait & Landscape posters.
- `emails/MfqcInvitation.tsx` — React Email invitation template.

## Export & Offline

- **PDF / Posters:** `/?print-pdf`, `/posters/`, `/posters/?layout=landscape`, or `?poster`.
- **Offline:** assets are cached automatically via Service Worker and update silently on reload.
