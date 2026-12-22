# Storybook Quality Checklist

## Preconditions
- [ ] Figma final approval recorded.
- [ ] Technology plan approved.
- [ ] Repository conventions inspected.
- [ ] Component mapping approved.

## Architecture
- [ ] Reusable public exports.
- [ ] No unnecessary dependencies.
- [ ] Token pipeline is canonical and repeatable.
- [ ] Documentation and contribution guidance exist.

## Components
- [ ] Match approved Figma.
- [ ] Props are rational and typed where supported.
- [ ] Meaningful variants and states work.
- [ ] Responsive behavior matches approved rules.
- [ ] Semantic and accessible behavior implemented.
- [ ] No unauthorized visual deviations.

## Storybook
- [ ] Navigation matches component taxonomy.
- [ ] Stories cover meaningful variants and states.
- [ ] Controls are useful and constrained.
- [ ] Docs are understandable to non-developers.
- [ ] Token and accessibility notes included.
- [ ] Examples and edge cases are realistic.

## QA
- [ ] Typecheck run where applicable.
- [ ] Lint/format checks run where configured.
- [ ] Tests run and results recorded.
- [ ] Storybook build run.
- [ ] Accessibility checks performed and limitations recorded.
- [ ] Responsive checks performed.
- [ ] Code compared with Figma by measured values.
- [ ] Real phone and screen reader tests run from `templates/DEVICE-TESTING.md`, or each unrun item reported as untested.

## Delivery
- [ ] Local run/install instructions.
- [ ] Integration examples.
- [ ] Token export instructions.
- [ ] Known limitations and omissions.
- [ ] Final approval recorded.
