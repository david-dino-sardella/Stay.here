# Stay design system

Plain-text reference for people and AI agents building UI in this repo. It describes what `web/styles.css` already does, so new pages match. Format follows the awesome-design-md convention.

## Character
Playful, confident and a little loud. Saturated electric blue with a lime accent, frosted-glass cards, heavy uppercase headlines, pill buttons. It should feel like a treat, not a bank. Customer pages are re-themed per business (see Theming).

## Colour
| Token | Value | Use |
|---|---|---|
| `--blue` | `#481DFF` | Page background (with a soft light-blue radial at the top) |
| `--lime` | `#D4FF00` | Primary action, links, focus ring, active stamps |
| `--night` | `#0E0725` | Text on lime, deep shadows |
| `--white` | `#FFFFFF` | Body text |
| `--muted` | `rgba(255,255,255,.75)` | Secondary text |
| `--danger` | `#FF4D6D` | Errors, delete |
| `--glass-b` | `rgba(255,255,255,.32)` | Glass borders, dashed empty slots |

Rules: text on lime is always `--night`. Never put lime text on a white surface. Errors use `--danger` with white text.

## Typography
Font: **Geologica** (400, 600, 700, 900), loaded by `ui.js` with preconnect and `display=swap`.
- Headings (h1-h3): 900 weight, UPPERCASE, letter-spacing -0.05em, line-height .98. h1 `clamp(28px, 6.5vw, 42px)`, h2 `clamp(18px, 4.6vw, 22px)`, h3 16px.
- Body 16px / 400. Labels 13px / 600. Muted notes 14px. Eyebrow 12px / 700 uppercase, tracking .08em, lime.
- Big numbers (`.stat`): 900, `clamp(30px, 8vw, 42px)`.

## Shape and spacing
- Cards (`.glass`): radius 24px (`--r-card`), padding 22px (18px under 640px), 16px gap.
- Fields: radius 16px (`--r-field`), padding 14px 16px, 16px text so iOS does not zoom.
- Buttons and pills: fully rounded (`--r-pill`). Minimum tap target 44px (`--tap`).
- Page width: 460px phone column (`.wrap`), 960px (`.mid`), 1180px (`.wide`).

## Components
- **Glass card**: gradient `rgba(255,255,255,.14)` to `rgba(14,7,60,.5)`, 10px backdrop blur, 1px `--glass-b` border, inset top highlight, soft indigo shadow. Border brightens on hover.
- **Primary button** `.btn`: lime gradient, `--night` text, bold 16px, subtle shine sweep every 5.5s, lifts 3px on hover, presses to .97.
- **Ghost button** `.btn.ghost`: glass fill, white text, lime border on hover.
- **Icon action** `.iconAct`: 36px circle for archive / restore / delete. Delete is `--danger`.
- **Pill** `.pill`, **lime pill** for status.
- **Stamps** `.slot`: 54px rounded squares, dashed when empty, solid lime when filled.
- **Keypad** `.keys` + `.dots`: 3-column PIN pad, 4 dots that fill lime.
- **Toast**: small bottom toasts from `errors.js`, auto-dismiss, swipe away, red for errors.
- **Table**: 12px 10px cell padding, hairline row dividers, row hover tint, scrolls horizontally on phones.

## Motion
Easing `--ease` for entrances, `--pop` (overshoot) for playful moments. Page children rise in with a short stagger. Everything stops under `prefers-reduced-motion`.

## Accessibility
- Visible focus: 3px lime outline with offset on every interactive element.
- Icon-only buttons and keypad keys need `aria-label`.
- Live regions for results and errors (`aria-live`).
- Primary content is marked `role=main` by `ui.js`.

## Theming (customer pages)
`customer.html` sets `--p` (primary), `--s` (secondary), `--a` (accent) and `--on-a` per business. `--on-a` is chosen from accent luminance so button text stays readable. Footer always reads "Powered by stay.here". Staff and operator pages keep the Stay identity.

## Do and don't
- Do keep headlines short, uppercase and tight. Do use lime sparingly, for the one thing to press.
- Don't add new brand colours, sharp corners, or thin light font weights.
- Don't use red for anything but errors and delete.
