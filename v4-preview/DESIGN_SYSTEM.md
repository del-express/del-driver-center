# FAY Driver Center — V4 preview tokens

This file lives only under `v4-preview/`. It does not replace a root `DESIGN_SYSTEM.md`.

Preview only. These pages are not the live site.

## Color

| Token | Value | Use |
| --- | --- | --- |
| Primary | `#172B45` | Header, selected controls, primary buttons |
| Page | `#F7F8FA` | Page background |
| Card | `#FFFFFF` | Cards and lists |
| Text | `#101828` | Primary text |
| Secondary | `#667085` | Secondary text |
| Success | `#15803D` | Open state, next-week accent |
| Warning | `#D97706` | Reminders |
| Danger | `#DC2626` | Safety marker and fine callouts |
| Brand blue | `#1570EF` | Rare accent only |

## Shape and type

- Card radius 14px (12–16).
- Primary button height 54px (52–56).
- Page side padding 16px.
- Spacing on a 4/8px scale.
- Title 26–30px, body 16px, secondary 13–14px.
- Fonts: Inter and system UI for English; PingFang SC, Noto Sans SC, and system CJK for Chinese.
- Icons are inline Lucide strokes. The WhatsApp mark is the brand glyph, not a stand-in icon.
- Borders, shadows, and gradients stay minimal.

## Layout

- Mobile first at 390px, with `viewport-fit=cover` and safe-area insets.
- At 960px and wider the four-item nav becomes a side column and the action grid becomes four columns. The phone column is not stretched across the desktop window.
- Bottom nav on a phone: Home, Schedule, Payment, Support.

## What this preview does not change

- Policy sentences stay the wording in `assets/content.js`.
- Weekly schedule reads `assets/availability.js`. The preview forces `?mock=open` unless a mock query is already present, so a submit does not post to the sheet.
- Payment dates are the existing Saturday–Friday NET 7 rule. No wage amount and no payment status.
