# Design Token Reference (lib/tokens.css.md)

This file documents the design tokens defined in `app/globals.css` — the
project's single source of visual truth. It is documentation only: the
*live* values are in `globals.css`. If you change a token there, update this
reference in the same change.

## Colors

| Token | Value | Use |
|---|---|---|
| `--color-navy` | `#080D18` | Deep navy base — page background |
| `--color-surface` | `#111A2A` | Raised surface panels |
| `--color-elevated` | `#1A2538` | Elevated cards, chips |
| `--color-ice` | `#F0F4FA` | Primary text (ice white) |
| `--color-gold` | `#C7A45C` | Metallic gold identity accent |
| `--color-gold-strong` | `#D9BC79` | Gold hover / emphasis |
| `--color-blue` | `#4A9EFF` | Electric blue — technical lighting, focus rings, links |
| `--color-blue-deep` | `#2F6FD4` | Deep blue for gradients |
| `--color-muted` | `#9AA9BD` | Secondary / muted text |
| `--color-line` | `rgba(154,169,189,.16)` | Subtle borders |
| `--color-line-strong` | `rgba(154,193,255,.35)` | Emphatic borders |

## Typography

| Token | Value | Use |
|---|---|---|
| `--font-display` | Space Grotesk stack | Headings (`font-display`) |
| `--font-sans` | Inter stack | Body / interface (`font-sans`) |
| `--font-mono` | JetBrains Mono stack | Code, technical labels (`font-mono`) |

Utilities `font-display` / `font-sans` / `font-mono` come from these tokens;
`uppercase tracking-widest` accompanies mono labels for the technical-label
style.

## Spacing, radii, shadows

| Token | Value |
|---|---|
| `--spacing-section` | `5rem` — major section separation |
| `--radius-card` | `.75rem` — "rounded but professional" |
| `--radius-pill` | `9999px` — chips / tags |
| `--shadow-card` | `0 4px 24px rgba(0,0,0,.35)` |
| `--glow-gold` / `--glow-blue` | restrained brand glows |

## Motion

`--duration-fast` 150ms · `--duration-base` 250ms · `--duration-slow` 450ms ·
`--ease-out-soft` `cubic-bezier(.33,1,.68,1)`.

## Z-index conventions

`--z-content` 1 · `--z-nav` 20 · `--z-backdrop` 30 · `--z-overlay` 40.
All overlay layers must use these tokens; nothing invents `z-index: 9999`.

## Layout

`--container-prose` 44rem (article reading width) · `--container-page`
76rem (max page width).

## The rule

Components consume tokens through Tailwind utilities (`bg-navy`,
`text-muted`, `rounded-card`, `duration-fast`, ...). **No raw hex values, no
arbitrary spacing** in components. One token edit in `globals.css` = one
global redesign.
