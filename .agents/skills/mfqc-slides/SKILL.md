---
name: mfqc-slides
description: Project-specific conventions for the MFQC Reveal.js + React 19 presentation, printable posters, design tokens, and print/PDF geometry. Use when adding or editing slides, diagrams, animations, or print styles in this repository.
---

# MFQC Slides & Posters Conventions

## 1. Slide Primitives & Responsive Layout

- Prefer existing components over raw slide markup:
  - `SlideSection` (`brand`, `meta`, `title`, `lead`, `children`) for standard slides.
  - `StatementSlide` (`brand`, `meta`, `tag`, `statement`, `detail`, `accent`) for key takeaways.
  - `SlidePoints` and `FeatureItem` for structured cards and comparisons.
  - `MojoCodeBox` for syntax-highlighted Mojo snippets and `DiagramSteps` for Reveal-driven multi-step SVG diagrams.
- Always style responsive slide layouts with `@min-[768px]/deck:` (and `@min-[640px]/deck:`) container queries rather than viewport `md:`/`sm:` breakpoints—`.reveal .slides` defines `container: deck / inline-size` so the `440px` mobile canvas and `1600×900` desktop/PDF canvas stay consistent.
- Keep copy concise so every slide fits inside the canvas without clipping at `320×568`, `390×844`, `820×1180`, and `1440×900` (enforced by Playwright E2E tests).

## 2. Design Tokens, Fonts & Motion

- Palette tokens (`src/styles/base.css`): `--color-mfqc-black` (`#000000`), `--color-mfqc-card` (`#08080c`), `--color-mfqc-yellow`, `--color-mfqc-cyan`, `--color-mfqc-pink`, `--color-mfqc-purple`, `--color-mfqc-white`, `--color-mfqc-gray`. Wide-gamut Display P3 and Rec.2020 overrides are already wired in `:root`.
- Fonts (`src/styles/fonts.css`): bundled `.woff2` only — `Syne` (`font-display`), `Space Grotesk` (`font-sans`), `JetBrains Mono` (`font-mono`). Do not add external Google Font requests to the deck or posters (offline Service Worker tests fail on external requests).
- Gate decorative animations on `@media screen and (prefers-reduced-motion: no-preference)` and `.reveal[data-motion="enabled"] [data-motion-active]`. Reveal owns slide/fragment state; CSS owns animation timing and pauses (`data-motion-paused`).

## 3. Reveal.js + React 19 Lifecycle & Print/PDF

- `RevealDeck` (`src/components/RevealDeck.tsx`) initializes a single `Reveal` instance per mount, exposes `window.RevealDeck`, and updates via `deck.configure(config)` + `deck.layout()` without re-instantiating.
- Detect PDF export mode via `isPrintPdfSearch()` from `src/core/useRevealViewport.ts`. Keep `pdfSeparateFragments: false` in `src/core/deckConfig.ts`.
- Any print override for `?print-pdf` (`html.reveal-print`) must have a matching `@media print` rule so ordinary browser printing (`data-ordinary-print`) and `?print-pdf` stay in parity.
- Keep `?print-pdf` page geometry locked at `1664×936` (`.pdf-page`) with `1600×900` inner `<section>` (`src/styles/print.css`), and never set `display: inline !important` on color utility classes in print styles.
- Keep `src/config.ts` (`MFQC_CONFIG`, `MFQC_COPY`, `INVITATION_DEFAULTS`) as the single source of truth for URLs, contact info, and shared poster/email copy.

## 4. Google Stitch Slide & Poster Workflow

- **Design System & Project Binding**:
  - Root `DESIGN.md` mirrors `src/styles/base.css`, `src/styles/fonts.css`, and the geometry/component conventions above.
  - Keep Stitch project IDs out of tracked repo files: look up the active project with `stitch find projects --json`, bind one locally (`stitch config set project <project-id>`), or pass `--project <project-id>` (or attach it via `@stitch:` in chat).
  - Whenever palette or typography tokens change in `src/styles/base.css` or `src/styles/fonts.css`, update root `DESIGN.md` and sync it to Stitch (`stitch save file DESIGN.md --file ./DESIGN.md --project <project-id> --etag "<etag>"`).
- **Tool Split (`stitch` CLI + `StitchMCP`)**:
  - Use the **`stitch` CLI** for local browser captures (`stitch capture browser` against `bun run preview`), syncing `DESIGN.md` and screen HTML files (`stitch save file`, `stitch add node`), and prompting the Stitch design agent (`stitch create message`).
  - Use **`StitchMCP`** (`project_preview`) to render inline Focus Mode canvas previews in chat (and `canvas_add` when placing `DESIGN_SYSTEM` nodes).
- **Ideate → Translate Rules**:
  - Ideate new 16:9 (`1600×900`) slides and posters on the Stitch canvas using `DESIGN.md` and the reference screens.
  - **Never paste raw Stitch HTML/CSS or external Google Font `<link>` tags into `src/`**. Always translate approved Stitch designs into MFQC's React primitives (`SlideSection`, `StatementSlide`, `SlidePoints`, `FeatureItem`, `MojoCodeBox`, `DiagramSteps`).
  - Convert all responsive layout rules to `@min-[768px]/deck:` (and `@min-[640px]/deck:`) container queries.
  - Use bundled `.woff2` fonts (`font-display`, `font-sans`, `font-mono`) and `--color-mfqc-*` tokens exclusively.
  - Keep shared URLs, dates, contact info, and reusable copy in `src/config.ts`.
- **Mandatory Verification**: Run `bun run check` and `bun run test:e2e` after every translated slide or poster change to confirm zero clipping, offline Service Worker integrity, and `?print-pdf` parity.
