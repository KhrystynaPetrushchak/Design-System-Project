# Figma Structure Reference

## Page order

1. `Cover`
2. `🎨 Foundations`
3. `Components`
4. `Handoff & Documentation`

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

Group by category and atomic-design level where it improves navigation. Keep naming stable between Figma and code. Use section headings and consistent specimen layouts.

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
