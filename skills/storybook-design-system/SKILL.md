---
name: storybook-design-system
description: Implement an approved Figma design system as a reusable frontend component library with Storybook documentation, stories, controls, accessibility, and quality checks. Use only after final Figma approval.
---

# Storybook Design System Skill

## Purpose

Translate the approved Figma system into a reusable frontend library and an approachable Storybook documentation experience. Follow repository-level `CLAUDE.md`, `INSTRUCTIONS.md`, `RULES.md`, and `WORKFLOW.md`.

## Preconditions

- Final Figma approval is explicitly recorded.
- Storybook implementation plan and technology stack are approved.
- Existing repository conventions have been inspected.
- Component-to-code mapping is agreed.
- Required integrations/dependencies and permissions are available.

If any precondition is missing, stop and request it.

## 1. Inspect the project

Inspect:
- Framework and version.
- Language and type system.
- Package manager and lockfile.
- Build tooling.
- Styling approach.
- Existing component conventions.
- Testing, linting, formatting, and CI.
- Existing Storybook setup, if any.
- Deployment constraints.

Do not replace an existing stack merely because another stack is preferred. If no stack exists, propose a compatible option and obtain approval.

## 2. Architecture

Define and document:
- Package/folder structure.
- Public exports.
- Component naming and file conventions.
- Token import/generation pipeline.
- Styling strategy.
- Theme handling.
- Responsive strategy.
- Accessibility approach.
- Storybook organization.
- Testing and visual regression strategy.
- Versioning and contribution model.

Keep the canonical token source aligned with the Figma-approved token architecture. Generate relevant exports from the source; do not hand-maintain parallel values.

## 3. Component implementation

For each component:
- Match approved anatomy and visual behavior.
- Implement only approved variants and meaningful properties.
- Use typed props where supported.
- Use semantic HTML and accessible patterns.
- Implement keyboard and focus behavior.
- Support responsive/platform requirements.
- Implement disabled, loading, validation, selected, and other approved states where relevant.
- Keep component APIs small and predictable.
- Avoid arbitrary style escape hatches unless approved.
- Do not add visual behavior not present in approved Figma without a change request.

## 4. Storybook documentation

Organize stories by the approved component taxonomy. Each component documentation page should include:
- Purpose and usage.
- Anatomy.
- Props/controls and defaults.
- Variants and states.
- Usage examples and anti-patterns.
- Accessibility notes.
- Responsive behavior.
- Token references.
- Related components.
- Known limitations.

Use Controls/Args for meaningful user-adjustable properties. Avoid exposing internal implementation details or controls that create invalid combinations. Provide clear descriptions so non-developers can understand what they are viewing.

## 5. Stories

Create stories for:
- Default/primary use.
- Meaningful variants and sizes.
- Relevant interaction states.
- Long/short content and edge cases.
- Responsive contexts where applicable.
- Error/loading/empty states where relevant.

Do not create a story for every possible combination. Use representative coverage and explain the model.

## 6. Testing and QA

Where supported by the approved stack, run:
- Type checking.
- Linting and formatting.
- Unit/component tests.
- Interaction/accessibility tests.
- Storybook build.
- Visual regression tests.
- Responsive viewport checks.

Record exact commands and results. Do not claim a test passed unless it ran successfully. Do not hide skipped tests.

Compare implementation with approved Figma. Any intentional deviation requires a documented change request and approval.

## 7. Delivery

Provide:
- Storybook URL or local run instructions.
- Installation and integration guide.
- Public component exports.
- Token source and generated outputs.
- Theming instructions.
- Component usage examples.
- Contribution and versioning guidance.
- QA and accessibility report.
- Known limitations and outstanding work.

Do not publish packages, deploy Storybook, or modify production systems without explicit approval.

## Stop conditions

Stop and request approval if:
- The Figma source is not finally approved.
- The approved design cannot be implemented faithfully.
- The existing stack conflicts with the approved plan.
- A new design decision is needed.
- Token export is inconsistent.
- A dependency, deployment, or publishing action requires authorization.
