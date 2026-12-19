# Agent Guidelines

## Verification

Before finishing changes, run the relevant checks:

- `bun run check` — format, lint, and type-check (`bun fmt --check`, `bun lint`, `bun check`)
- `bun run check:unused` — unused files, exports, and dependencies (`knip`)
- `bun run email:build` — verify email export (when changing `emails/` or `src/config.ts`)
- `bun run test:e2e` — build and run Playwright suite across Chromium, Firefox, and WebKit (for UI, layout, print, or offline changes)
- Keep `Dockerfile` base image tags/digests aligned with `@playwright/test` in `package.json` and `.bun-version`.

## Skills

Load the matching local skill before making substantial changes in its area:

- **Slides, posters, styles & print/PDF:** `.agents/skills/mfqc-slides/SKILL.md`
- **Email templates:** `.agents/skills/react-email/SKILL.md`
- **Charts (`@tanstack/charts`):** run `bunx --no-install --package @tanstack/intent intent list` and load the matching skill with `bunx --no-install --package @tanstack/intent intent load @tanstack/charts#<skill>` (do not download a replacement if unavailable).

## Design Workflow (Google Stitch)

- Root `DESIGN.md` is the canonical design-system specification shared with Google Stitch.
- Ideate new slides and posters on the 16:9 Stitch canvas (`1600×900`) using `DESIGN.md` (use the `stitch` CLI for local captures and file sync, and `StitchMCP` `project_preview` for inline canvas previews).
- Always translate approved Stitch designs into MFQC's React primitives (`SlideSection`, `StatementSlide`, `SlidePoints`, `FeatureItem`), `@min-[768px]/deck:` container queries, bundled `.woff2` fonts only (never external Google Fonts), and `src/config.ts` copy.
- Verify every translated change with `bun run check` and `bun run test:e2e`.
