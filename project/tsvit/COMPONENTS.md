# Components — TSVIT Lingerie

Figma: "TSVIT DESIGN SYSTEM", page Components. Tokens: `tokens/components.tokens.json`.

## Layout standard (from Khris's example, 2026-12-22)
- Components page: one Figma section per category (Actions, Inputs, ...). Each component sits in its category, for example dropdowns under Inputs.
- A category section holds an overview frame (header, "All ... components" table: type, description, options and states), then one "<Name> — Spec" frame per component, stacked.
- A spec frame: doc header (breadcrumb, title, description, chips) over a grid. Columns: Light and Wine backgrounds, each Medium, Small, Large. Rows: state, then style or type. Below: property combinations for every style and size on both backgrounds.

## Category 1: Actions (waiting for approval)

| Component | Styles | States | Variants | Options |
|---|---|---|---|---|
| Button | Primary, Secondary, Tertiary | Default, Hover, Pressed, Focus, Disabled, Loading | 108 | Label, leading icon, trailing icon |
| Icon button | Primary, Secondary, Tertiary | the same plus Selected | 126 | Icon |
| Text link | Default, Neutral | Default, Hover, Pressed, Focus, Visited, Disabled | 72 | Label, trailing icon |

Every style exists on light and on wine backgrounds. Heights: Large 56, Medium 48, Small 40. 14 line icons (Proposed) sit in their own Icons section.

## For implementation
- Small buttons (40) need a 44px hit area in code.
- Loading keeps the label and sets `aria-busy`; repeat clicks are blocked.
- Icon buttons need an accessible name. Selected maps to `aria-pressed`.
- Disabled links lose the underline and are not focusable.
- Focus is a 2px ring with a 2px gap, shown for keyboard focus.

## Checks run
| Check | Result |
|---|---|
| Unlinked colours or unstyled text in the Actions section | None |
| Text and icon contrast, 258 enabled variants | All pass |
| Component tokens in Figma compared with JSON | Identical (155 tokens) |
