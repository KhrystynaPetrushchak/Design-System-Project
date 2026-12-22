# Component Implementation Reference

## API design

- Expose only approved, meaningful design properties.
- Prefer discriminated unions/enums for constrained variants.
- Use composition/slots for genuinely variable content.
- Avoid boolean prop explosions and contradictory states.
- Define defaults explicitly.
- Keep styling token-driven.
- Preserve semantic HTML and native behavior when appropriate.

## State behavior

Implement only states relevant to the component:
- Rest/default.
- Hover.
- Focus-visible.
- Active/pressed.
- Disabled.
- Loading/busy.
- Selected/checked.
- Invalid/error.
- Success.
- Read-only.

States must behave correctly, not merely appear as static visual snapshots.

## Token consumption

- Import generated token outputs.
- Do not hardcode brand values in component styles.
- Keep semantic and component aliases intact.
- Ensure theme changes use approved token modes.
- Document any technical exception.

## Responsive behavior

Implement the approved responsive rules. Do not infer mobile behavior solely by shrinking desktop dimensions. Test content overflow, long labels, touch use, and layout transitions.
