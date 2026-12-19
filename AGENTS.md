# Agent Guidelines

## Verification

Before finishing changes, run the relevant checks:

- `bun run check` — format, lint, and type-check (`bun fmt --check`, `bun lint`, `bun check`)
- `bun run check:unused` — unused files, exports, and dependencies (`knip`)
- `bun run email:build` — verify email export (when changing `emails/` or `src/config.ts`)
- `bun run test:e2e` — build and run Playwright suite across Chromium, Firefox, and WebKit (for UI, layout, print, or offline changes)

## Skills

Load the matching local skill before making substantial changes in its area:

- **Slides, posters, styles & print/PDF:** `.agents/skills/mfqc-slides/SKILL.md`
- **Email templates:** `.agents/skills/react-email/SKILL.md`
- **Charts (`@tanstack/charts`):** run `bunx --no-install --package @tanstack/intent intent list` and load the matching skill with `bunx --no-install --package @tanstack/intent intent load @tanstack/charts#<skill>` (do not download a replacement if unavailable).
