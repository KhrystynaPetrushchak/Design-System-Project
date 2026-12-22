# Figma Structure Reference

## Page order

1. `🌸 Cover`
2. `-` (divider page)
3. `🎨 Foundations`
4. `-` (divider page)
5. `🧩 Components`
6. `-` (divider page)
7. `📘 Handoff & Documentation`

Keep these names, emoji and divider pages exactly. Set the canvas background of the Cover page to the same colour as the cover frame, so the cover reads as one surface.

## Foundations organization

Use clearly labeled sections for:
- Color primitives.
- Semantic colors and theme modes.
- Typography.
- Spacing and sizing.
- Grid and breakpoints.
- Radius and borders.
- Elevation/shadows.
- Motion.
- Iconography/imagery rules where relevant.
- Token architecture and source references.

## Components organization

Group by category. Keep naming stable between Figma and code.

### Keep sections small

Long sections are hard to take in. When a category holds more than about seven components, or its section would become one very long column, split it into groups of related components (for example Inputs: text fields; dropdowns and date; choices; size, quantity and files).

- One Figma section per group, named `<Category> · <Group>`. A small category stays one section named after the category.
- Each section starts with its own short overview: title, one line of description, and a table of the components in that section (type, description, options and states). Then one `<Name> — Spec` frame per component.
- Place the sections of one category side by side in one row, and give each category its own row.

### Consistent spacing

Pick the values once and use them in every section. Defaults:

- Every overview and spec frame on the page has the same width (for example 2408).
- Section padding is the same on all four sides (80), and the gap between frames is the same value (80).
- Gaps between sections in a row (200) and between rows (400) do not vary.
- Content narrower than the frame is laid out side by side and wraps inside the same width. Do not shrink the frame to fit it.
- Doc headers span the full frame width with the same inner padding.

Check widths, padding and gaps with a script before asking for approval.

## Component specimen layout

For each component:
- Place documentation before or adjacent to the specimens.
- Use a predictable matrix with rows/columns for approved variants and applicable states.
- Label each row/column.
- Include representative content and edge cases.
- Avoid showing every mathematically possible property combination.

## Handoff organization

Include component specifications, token maps, accessibility notes, responsive rules, source register, omissions, decisions, and implementation mapping.

## Naming

Use names that are searchable and consistent, for example:
- `Button / Primary`
- `Input / Text`
- `Navigation / Tabs`
- `color/semantic/text/primary`
- `button/primary/background/default`

Use one naming convention consistently. Avoid abbreviations unless agreed.
