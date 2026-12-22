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

### One row of columns

Lay the page out as one left-to-right row, so people can scan it column by column.

- One column (Figma section) per component family or group, for example `Actions`, `Text fields`, `Choices`. Split a family when its column would become very long.
- Each column starts with a title banner: a light brand fill, a dashed brand border and the group name in large brand-coloured text.
- Below the banner, stack one `<Name> — Spec` frame per component. Do not add overview tables above them.
- All columns are top aligned and keep the same order as the handoff page.

### Consistent spacing

Pick the values once and use them in every column. Defaults:

- Every banner and spec frame on the page has the same width (for example 2408).
- Section padding is the same on all four sides (80), and the gap between frames is the same value (80).
- The gap between columns (200) does not vary.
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

Include token maps, accessibility notes, responsive rules, source register, omissions, decisions, and implementation mapping.

Specify components as one handoff sheet per component (not one shared table), grouped as on the Components page. Each sheet has, in this order:

1. Header: name, description, variant and property counts.
2. Preview: the default variant on every supported background or theme.
3. Usage and accessibility guidance.
4. Anatomy and spacing: redlines for each size with a measurement table (element, property, value, token).
5. Properties: name, type, values, default.
6. Tokens: every bound variable, what it aliases, its value and where it is used.
7. States and transitions.
8. Keyboard and ARIA.
9. Content and edge cases.
10. Developer API.

Read measurements, properties and tokens from the components by script. Label behaviour that has not been built or tested as proposed.

## Naming

Use names that are searchable and consistent, for example:
- `Button / Primary`
- `Input / Text`
- `Navigation / Tabs`
- `color/semantic/text/primary`
- `button/primary/background/default`

Use one naming convention consistently. Avoid abbreviations unless agreed.
