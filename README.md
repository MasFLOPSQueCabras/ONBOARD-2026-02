# Más FLOPS que Cabras 🐐 — HPC Onboarding

Onboarding presentation for the **Más FLOPS que Cabras** Student Supercomputing & HPC group at Universidad de los Andes.

**Live Presentation:** [https://masflopsquecabras.github.io/ONBOARD-2026-02/](https://masflopsquecabras.github.io/ONBOARD-2026-02/)  
**Printable Poster:** [https://masflopsquecabras.github.io/ONBOARD-2026-02/posters/](https://masflopsquecabras.github.io/ONBOARD-2026-02/posters/)  
**Email Invitations:** [docs/email-guide.md](docs/email-guide.md)

## Commands (Vite+ & React Email)

```bash
bun install          # Install dependencies
bun run dev          # Start development server (vp dev)
bun run check        # Format, lint & type-check (vp check)
bun run check:unused # Find unused files, exports and dependencies (Knip)
bun run build        # Build for production (vp build)
bun run fmt          # Format code (vp fmt)
bun run lint         # Lint code (vp lint)
bun run email:dev    # Live preview email templates (localhost:3000)
bun run email:build  # Render email templates to HTML and text (emails/dist/)
bunx --no-install playwright install chromium  # One-time browser setup
bun run test:e2e     # Build and run Chromium smoke checks
```

## Shared configuration and layout

- `src/config.ts` owns the public URLs, contact details, and invitation defaults. The existing March 2026 event is retained; update these defaults before reusing the invitation.
- `src/data/hardware.ts` records hardware capabilities and metric sources, measurement scope, and reference dates. The GTC Berlin update distinguishes a Vera Rubin NVL72 rack from the DSX POD reference design announced on October 21, 2026. B300 and GB300 NVL72 memory figures are aggregate specifications, not workload speedups. Unsupported power values are omitted.
- `src/theme.css` imports the base theme, Reveal layout, animations, and print modules in `src/styles/`.
- Slides use the named `deck` container for responsive utilities, for example `@min-[768px]/deck:text-[24px]`. The canvas remains 440px wide in compact mode and 1600px in desktop/print mode. Charts consume the same viewport state. Standalone posters retain viewport breakpoints.
- `SlideHeader`, `PosterBrand`, and `OnboardingQR` provide shared visual elements without merging the different poster layouts.

## Verification

`bun run check`, `bun run check:unused`, `bun run email:build`, and `bun run test:e2e` run in CI for pull requests and deployment branches. Only non-PR runs on `main`/`master` can deploy to Pages.

The Chromium suite checks slide navigation, overview, poster return navigation, reduced motion, desktop/phone/tablet layouts, rotation, chart labels, and PDF geometry. It writes deck and poster PDFs under `test-results/` for visual inspection; failures also retain screenshots and traces. Inspect those PDFs after changing print styles. Tests use the production `/ONBOARD-2026-02/` base path.

The repository’s Codex configuration starts Playwright MCP with the same local Chromium installation as the tests. Use `bun run build` and `bun run preview` to inspect the production deck. Browser artifacts go in `test-results/playwright-mcp/`.

Open `/?print-pdf` to export the deck or `/posters/?layout=landscape` for a landscape poster. The existing `?poster` and `#poster` preview entry points remain supported. Wait for fonts and charts to load before printing.

## Offline presentation

The opening sequence is **title → QR → navigation guide → presentation sections**. Up/down moves within a section; left/right changes sections. Slides with staged content reveal or hide those elements before advancing. Escape opens the overview; phone users can use the on-screen arrows.

The first online visit to either the deck or `/posters/` automatically downloads the complete presentation, both poster layouts, images, and locally bundled fonts. Wait for the “Guardando para usar sin conexión…” message to disappear before disconnecting. There is no installation step and no need to visit every slide. Navigation, reopening, poster previews, and printing then work offline, including `?print-pdf`, `?poster`, `#poster`, and `posters/?layout=landscape`.

New releases download in the background. **“Actualización lista · Recarga para actualizar”** means the next browser Reload will activate the downloaded version while preserving the URL/slide. Open tabs are never automatically reloaded. An interrupted download cannot replace a working cached release; reconnecting retries preparation.

Offline storage requires HTTPS (or localhost) and browser support for service workers. Clearing site data or browser storage eviction removes the saved copy. External links still need a connection. Service workers are disabled in the development server; use `bun run build` and `bun run preview` to test offline behavior under `/ONBOARD-2026-02/`.

## Pinned toolchain

Use **Bun 1.4.5**, pinned in `.bun-version` and `package.json`, with Node 24.11 or newer in the Node 24 series. Run `bun run scripts/verify-bun.ts` to verify the pin. CI installs the exact Bun version, checks it against package metadata, and uses `bun install --frozen-lockfile`. Vite Plus, its Vite alias, and the Vitest override are upgraded together to keep the toolchain compatible.

The browser suite also verifies offline first visits, poster-first loading, cache failures and retries, and activation of a second release only after browser Reload. It checks every slide at every fragment step at 320×568, 360×800, 390×844, and 844×390, including clipped code, navigation touch targets, and poster overflow. Poster toolbars contain the offline status so it never floats over a QR code.
