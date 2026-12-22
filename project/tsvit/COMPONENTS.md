# Components — TSVIT Lingerie

Figma: "TSVIT DESIGN SYSTEM", page Components. Tokens: `tokens/components.tokens.json`.

## Category 1: Actions (waiting for approval)

| Component | Styles | Sizes (height) | States | Variants | Options |
|---|---|---|---|---|---|
| Button | Primary, Secondary, Tertiary, Inverse | Large 56, Medium 48, Small 40 | Default, Hover, Pressed, Focus, Disabled, Loading | 72 | Label, leading icon, trailing icon |
| Icon button | Primary, Secondary, Tertiary, Inverse | Large 56, Medium 48, Small 40 | Default, Hover, Pressed, Focus, Disabled, Loading, Selected | 84 | Icon |
| Text link | Default, Neutral, Inverse | Large, Medium, Small | Default, Hover, Pressed, Focus, Visited, Disabled | 54 | Label, trailing icon |

14 line icons were drawn for these components (Proposed; no brand icon set exists).

## For implementation
- Small buttons (40) need a 44px hit area in code.
- Loading keeps the label and sets `aria-busy`; repeat clicks are blocked.
- Icon buttons need an accessible name. Selected maps to `aria-pressed`.
- Disabled links lose the underline and are not focusable.
- Focus is a 2px ring with a 2px gap, shown for keyboard focus.

## Checks run
| Check | Result |
|---|---|
| Text and icon contrast, 177 enabled variants | All pass |
| Unlinked colours or unstyled text inside components | None |
| Component tokens in Figma compared with JSON (114) | Identical |
| English and Ukrainian labels | Render correctly |
