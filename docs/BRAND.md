# Brand and design system

**Name:** Volunteer Connect (always two words, both capitalised).
**Line:** "Give your time where it counts, and keep proof that it did."
**Personality:** trustworthy, warm, precise, unpretentious. Sounds like a careful friend, not a charity appeal.

## Mark
A speech-bubble tile (one sharp corner: a conversation, a connection) holding a check whose long stroke rises like an arm, with a coral head at its end. It reads as "someone putting their hand up" and as "done and confirmed", which is the product in one shape. Source: `src/components/Logo.tsx`, `src/app/icon.svg`. White-tile variant for dark backgrounds.

## Colour (v2, December 2026)
| Token | Hex | Use |
|---|---|---|
| Brand 600 (ultramarine) | `#2f3fe0` | Brand fields, primary actions, links |
| Brand 950 | `#0b1040` | Footer, dashboard sidebar, organiser screen |
| Coral 400 | `#ff6b45` | One sharp accent: the closing call to action, match bars, active nav. Fills only, never small text on white |
| Ink | `#0b0e1f` | Text |
| White / Sand | `#ffffff` / `#f4f5fa` | Ground / dashboard canvas and alternating bands |
| Verified | `#127a4a` | Only for verified states |
| Danger | `#b42318` | Errors, rejection |

Ultramarine was chosen to stand apart from the teal and green most nonprofit sites use. All text pairs meet WCAG AA.

## Type
- **Schibsted Grotesk** 700–800 for headlines: sturdy, newspaper-grade, not decorative.
- **Inter** for interface and body.

## Interaction
The home page demonstrates the product instead of describing it: a working matcher (the real scoring function over sample listings) and a three-step check-in, confirmation and certificate demo with a live rotating code.

## Rules
- "Verified" green appears only when a real check happened.
- Sample data always carries the "Demo data" badge.
- No tracked-capital labels, numbered 01/02 steps, decorative gradients or blurred blobs.
- No stock photos of smiling volunteers. Real photography only, with permission, once it exists. Until then, product illustrations built from the real UI.
- Motion is subtle and respects reduced-motion settings.
