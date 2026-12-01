# Loc Hoang portfolio

## Overview

The opening section pairs a two-line role heading and a short introduction with orange and clear glass braces. The primary action leads to technical expertise. The secondary action leads to professional experience. A strip beneath the hero pairs the five main technologies with their icons.

## Colors

| Role | Dark | Light |
| --- | --- | --- |
| Page background | `#111112` | `#f9f7f5` |
| Surface | `#1d1c1d` | `#efece9` |
| Main text | `#faf8f6` | `#111112` |
| Secondary text | `#c3bdb9` | `#544d48` |
| Accent | `#ff853e` | `#ac3c05` |

The accent marks the primary action, the emphasized line in the hero heading, and keyboard focus. The stacked mark uses three orange tones across the header, footer, and favicon. Edit the shared Tailwind v4 tokens in [app/theme.css](app/theme.css) to adjust the light and dark palettes, typography, glass blur and saturation, and motion timings. Each `light-dark()` pair lists the light value first.

## Typography

Be Vietnam Pro carries headings, body copy, and navigation labels in both languages. The site serves Latin and Vietnamese subsets at weights 400, 500, and 600. JetBrains Mono is used for technology tags and the short language indicator. Check heading wraps and control labels in English and Vietnamese at narrow widths.

## Layout

Sections share a centered container up to 1280 px wide. The hero pairs text and artwork side by side on wider screens. At 680 px and below, the artwork sits under the copy, the technology strip uses two columns, and the approach and experience sections stack.

The sticky desktop header keeps the brand at the start, section navigation in the center, and preferences at the end. At 680 px and below, or up to 1024 px in portrait orientation, the section links move to a fixed bottom bar with icons and labels. Language and appearance stay in the header. The bottom bar accounts for the device safe area.

## Elevation & Depth

The preferences, technology strip, expertise panel, approach panel, and experience cards use translucent surfaces with backdrop blur, a thin rim, and an inset highlight. A warm glow behind the brace sculpture gives the hero depth.

## Components

- **Expertise.** Four expandable buttons reveal a description and technology tags. Web development opens initially. Opening another discipline closes the previous panel.
- **Approach.** Three ordered steps cover planning, implementation, and review within one panel.
- **Experience.** Three cards group individual contributions by domain. The section heading assembles letter by letter on scroll where motion is enabled. It stays static on phones and when reduced motion is requested.
- **Hero artwork.** The braces settle into place on entry and lift on hover where supported. Reduced motion removes this movement and disables the expertise panel transition.
