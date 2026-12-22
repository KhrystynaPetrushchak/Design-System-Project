# Storybook Accessibility and Testing Reference

## Accessibility implementation

- Semantic HTML.
- Accessible names and labels.
- Keyboard operation.
- Visible focus.
- Correct roles/states where native semantics are insufficient.
- Error and help text associations.
- Dialog/menu focus management.
- Reduced motion support where relevant.
- Non-color status communication.

## Testing

Use available project-approved tooling. Potential test types:
- Unit tests for deterministic logic.
- Component/interaction tests for behavior.
- Accessibility automated checks.
- Keyboard/focus tests.
- Visual regression checks.
- Responsive viewport checks.

Automated tools do not replace manual review. Report tool versions, commands, results, and limitations. Do not state WCAG conformance based only on an automated scan.

## Real devices and screen readers

Not a required step (RULES.md rules 74 to 76). Run these tests only when the owner asks. Otherwise state that real devices and screen readers were not tested, and never present emulation or automated scans as such tests.
