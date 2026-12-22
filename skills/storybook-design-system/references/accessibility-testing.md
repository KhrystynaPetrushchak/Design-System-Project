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

Required before the final Storybook approval (RULES.md rules 73 to 76). Use `templates/DEVICE-TESTING.md`. A cloud session has no physical phone or screen reader: prepare the checklist and a build the tester can open, ask the owner to run it, and record the results. Making that build reachable from a phone is a deployment and needs approval; running Storybook on the tester's computer and opening it over the local network does not publish anything.
