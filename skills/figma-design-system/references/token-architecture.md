# Token Architecture Reference

## Layers

### Primitives
Raw values without UI intent.
Examples:
- `color.blue.500`
- `space.4`
- `radius.2`
- `font.size.16`
- `shadow.2`

### Semantic
Purpose-based aliases.
Examples:
- `color.text.primary`
- `color.surface.default`
- `color.border.subtle`
- `color.action.primary`
- `color.feedback.danger`
- `space.control.inline`
- `radius.control`

### Component
Component-specific aliases.
Examples:
- `button.primary.background.default`
- `button.primary.background.hover`
- `input.border.focus`
- `badge.success.text`

## Naming

Use lowercase dot-separated or slash-separated paths consistently. Pick one convention for the project and document it. Names must communicate role, not appearance alone. Avoid names such as `blue-button` for semantic tokens.

## Project convention

Use the naming grammar and file split in `foundations-completeness.md` unless the owner supplies their own.

## DTCG source

Use the current DTCG-compatible token object structure supported by the selected tooling. A simple illustrative example:

```json
{
  "color": {
    "primitive": {
      "brand": {
        "500": {
          "$type": "color",
          "$value": "#2457A6",
          "$description": "Observed primary brand color; source recorded in token metadata."
        }
      }
    },
    "semantic": {
      "action": {
        "primary": {
          "$type": "color",
          "$value": "{color.primitive.brand.500}"
        }
      }
    }
  }
}
```

The example values are illustrative only and must never be copied into a real product without evidence or approval.

## Required token metadata

For every token record:
- Stable name/path.
- DTCG type.
- Value or alias reference.
- Description.
- Evidence status.
- Source/decision reference.
- Applicable theme/platform.
- Generated code syntax for applicable target technologies.
- Deprecation/replacement metadata when relevant.

## Code syntax/export targets

Generate only approved targets:
- CSS custom properties.
- SCSS variables/maps.
- Tailwind theme/configuration compatible with the project's Tailwind version.
- TypeScript constants/types.
- Swift values/assets where relevant to iOS.
- Android XML resources where relevant to Android.

All outputs must be generated from the canonical token source. Never manually maintain parallel token values.

## Modes and responsiveness

- A mode is justified by an evidenced or approved theme (e.g. Light/Dark).
- If only one theme exists, implement only that theme.
- Propose an additional theme separately; do not implement without approval.
- Responsive values should be introduced only when a token genuinely changes by breakpoint/platform.
- Prefer semantic aliasing over duplicating entire token sets.

## Validation

Check missing references, cycles, duplicate values, type mismatch, invalid formats, unused tokens, and references to unknown tokens. Verify generated outputs are deterministic.
