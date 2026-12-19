# Design System: Más FLOPS que Cabras (MFQC)

Visual design system for the **MFQC** Student Supercomputing & HPC onboarding deck (16:9 slides) and printable posters at Universidad de los Andes.

## 1. Visual Theme & Atmosphere

Dark, high-contrast **neo-brutalist / inky neon** aesthetic built for lecture-hall projectors, wide-gamut OLED/HDR displays, and crisp PDF export.

- **Canvas**: Pitch black (`#000000`) layered with a subtle `48px × 48px` yellow dot-grid (`rgba(255, 230, 0, 0.16)` `1.5px` dots over `rgba(0, 0, 0, 0.7)`) and a refined top overhead neon filament (`240px × 1.5px` yellow-to-cyan highlight fading into a 5.5% downward light cone; hidden in print).
- **Geometry**: Zero border-radius (`0px`) on cards, badges, callouts, and posters. Structure relies on solid `4px`–`8px` neon top/left borders, hard-offset brutalist shadows (`4px`–`16px`, `0px` blur), and alternating `16px` corner squares on posters.
- **Density**: One clear technical takeaway per slide, generous breathing room at `1600×900`, compact stacked rhythm on mobile (`440px`).

## 2. Color Palette & Roles

Canonical `--color-mfqc-*` tokens (`src/styles/base.css`) with wide-gamut overrides for pro creative, OLED, and HDR screens:

| Token                 | Name               | sRGB      | Adobe RGB (`a98-rgb`) | Display P3       | Rec.2020         | Role                                                              |
| :-------------------- | :----------------- | :-------- | :-------------------- | :--------------- | :--------------- | :---------------------------------------------------------------- |
| `--color-mfqc-black`  | Pitch Black        | `#000000` | —                     | —                | —                | Primary canvas, QR background, inverted badge text                |
| `--color-mfqc-card`   | Obsidian Card      | `#08080c` | —                     | —                | —                | Poster frames, slide-number pill, dark surfaces                   |
| `--color-mfqc-white`  | Pure White         | `#ffffff` | —                     | —                | —                | Headings (`h1`–`h4`), statements, high-contrast foreground        |
| `--color-mfqc-gray`   | Cool Zinc Gray     | `#d4d4d8` | —                     | —                | —                | Lead paragraphs, card copy, secondary metadata                    |
| `--color-mfqc-yellow` | Phosphor Yellow    | `#ffe600` | `0.99 0.9 0.05`       | `0.99 0.91 0.08` | `0.95 0.89 0.12` | Primary highlight, hero badge fill, primary borders, progress bar |
| `--color-mfqc-cyan`   | Electric Cyan      | `#00f5d4` | `0.1 0.96 0.83`       | `0.15 0.96 0.84` | `0.22 0.95 0.83` | Secondary accent, header meta, brutalist shadows, controls        |
| `--color-mfqc-pink`   | Laser Pink         | `#ff2a85` | `0.98 0.15 0.52`      | `0.98 0.16 0.53` | `0.94 0.22 0.52` | Tertiary accent (3rd card, bottlenecks, warnings)                 |
| `--color-mfqc-purple` | Ultraviolet Purple | `#a855f7` | `0.65 0.32 0.96`      | `0.65 0.33 0.96` | `0.63 0.35 0.95` | Quaternary chart & hardware diagram accent                        |

- **Translucent panels & hairlines**: `rgba(255, 255, 255, 0.025)`–`0.03` card fills; `rgba(255, 255, 255, 0.20)`–`0.22` structural dividers.
- **Neon text legibility**: Tight `0 0 3px` `text-shadow` at `0.3` alpha in SDR (`0 0 4px` at `0.5` alpha in `@media (dynamic-range: high)`), stripped to `none` in print.

## 3. Typography Rules

Bundled `.woff2` fonts only (`@fontsource/*` in `src/styles/fonts.css` — never load external Google Fonts):

- **Syne (`font-display`, weight `800`)**: Wide brutalist display face for hero titles (`83.2px / 1.08` desktop, `32px / 1.25` mobile, `-0.03em` tracking).
- **Space Grotesk (`font-sans`, weights `400`, `700`)**: Slide titles (`64px / 1.06` desktop, `26px / 1.12` mobile, `-0.025em`), statements (`48px / 1.16` desktop, `20px` mobile), feature/card headings (`28px`–`36px` desktop, `15px`–`17px` mobile), leads (`24px` / `13.5px`), and body copy (`20px`–`21.6px` / `12px`–`13.5px`).
- **JetBrains Mono (`font-mono`, weights `400`, `700`, `800`)**: Uppercase header badges & metadata (`15.2px` / `9px`–`10px`, `0.08em`–`0.14em` tracking), section tags (`[ TAG ]`, `01 // LABEL` at `14px`–`16.8px` / `10px`), slide numbers (`13px` / `11px`), and Mojo code.

## 4. Component Stylings

- **Slide Header**: Full-width bar with `2px` `white/22` bottom border; left phosphor yellow pill (`#000000` `800` mono text, `4px 4px 0px` cyan offset shadow); right uppercase cyan mono metadata.
- **Standard Slide**: Centered content stack (`80px` horizontal, `48px` top, `56px` bottom desktop padding) below the header with bold title, muted gray lead, and structured body.
- **Statement Slide**: High-impact single takeaway with bracketed accent mono tag (`[ TAG ]`), `8px` accent left-bordered `48px` bold statement (`max-w-[1320px]`), and concise gray technical detail.
- **Card Grid (`SlidePoints`)**: 2- or 3-column grid (`24px` gap) of `white/[0.03]` cards with `4px` top accent borders (cycling yellow, cyan, pink), mono tag, bold heading, and gray body, plus an optional `6px` left-bordered takeaway bar.
- **Feature Block (`FeatureItem`)**: `4px` yellow/cyan left-bordered editorial block paired with geometric SVG diagrams or syntax-highlighted `MojoCodeBox` panels.
- **Printable Posters (`LandscapePoster`, `PortraitPoster`)**: `#08080c` surface, `4px` cyan/yellow frame, `12px`–`16px` hard brutalist shadow (removed in print), 4 alternating `16px` corner squares, and a `#000000` QR callout card with a white quiet zone.

## 5. Layout & 16:9 Geometry

- **Desktop & PDF Canvas**: `1600×900` (16:9) inner `<section>` centered inside a `1664×936` print/PDF page (`18px` vertical, `32px` horizontal margin).
- **Responsive Container**: `.reveal .slides` defines `container: deck / inline-size`; mobile uses a `440px` logical width (`760–1040px` height). All slide breakpoints use `@min-[768px]/deck:` and `@min-[640px]/deck:` container queries so mobile and `1600×900` desktop/PDF stay consistent without clipping.

## 6. Stitch Generation Notes

- **Atmosphere keywords**: `neo-brutalist dark supercomputing`, `pitch black #000000`, `obsidian #08080c`, `phosphor yellow #ffe600`, `electric cyan #00f5d4`, `laser pink #ff2a85`, `ultraviolet purple #a855f7`, `0px corners`, `hard-offset brutalist shadow`, `48px yellow dot-grid`, `Syne 800`, `Space Grotesk bold`, `JetBrains Mono uppercase`, `16:9 1600x900`.
- **Card slide prompt**: _"16:9 (1600×900) MFQC slide on `#000000` with yellow/cyan SlideHeader, 64px Space Grotesk title with yellow highlight word, gray lead, 3-column `border-t-4` cards (yellow, cyan, pink over `white/[0.03]`), and a bottom left-bordered takeaway bar."_
- **Statement slide prompt**: _"16:9 (1600×900) MFQC statement slide on `#000000` with yellow `[ TAG ]` mono label, 8px cyan left-bordered 48px bold statement, and two-line `#d4d4d8` technical explanation."_
- **Poster prompt**: _"Dark neo-brutalist landscape poster (`#08080c`, 4px cyan border, 16px yellow offset shadow, alternating corner squares) with `Más FLOPS que Cabras` Syne 800 title, concise pillars, and `#000000` QR card with white quiet zone."_
