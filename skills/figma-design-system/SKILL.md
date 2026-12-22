---
name: figma-design-system
description: Research, architect, build, document, and quality-check an evidence-based product design system directly in Figma. Use for Figma Foundations, variables, styles, components, component sets, variants, properties, responsive layouts, and design handoff. Do not use for Storybook implementation.
---

# Figma Design System Skill

## Purpose

Create the approved product design system directly in Figma using the available authorized Figma integration. Follow `../../CLAUDE.md`, `../../INSTRUCTIONS.md`, `../../RULES.md`, and `../../WORKFLOW.md`.

## Preconditions

- Discovery and research gates are approved.
- Platform scope is selected.
- Relevant source evidence is recorded.
- Figma destination and permissions are confirmed.
- Foundations must be approved before component implementation.
- Inspect actual MCP tools and schemas. Never assume a tool can create a particular Figma object.

## Execution

### 1. Inspect and plan
- Read project state, source register, approved decisions, and current Figma file state.
- Confirm page structure and naming conventions.
- Create a build plan and identify operations that the integration cannot perform.
- Ask approval before destructive edits or changes to existing shared libraries.

### 2. Foundations
Read `references/foundations-completeness.md` first and build everything it lists:
- Color primitives and semantic mappings.
- Typography styles.
- Spacing, sizing, grid, breakpoints, radii, borders, elevation, motion, and other relevant foundations.
- Variables, collections, modes, and styles where supported.
- Token descriptions and source references.
- Links/indexes to component families.

Use Primitives → Semantic → Components. Do not use component-specific tokens before the semantic layer is approved. Build full color ramps; distinguish sampled values from proposed interpolations. Typography labels such as H1–H6 and B1–B6 are naming conventions, not a license to invent unsupported typefaces or values.

### 3. Component architecture
For every approved category:
- Define component purpose and usage boundaries.
- Define anatomy and atomic-design classification.
- Keep properties minimal, meaningful, and predictable.
- Define variants by real design/behavior differences.
- Define states: default, hover, focus, pressed/active, disabled, loading, selected, error, success, or other relevant states.
- Do not include impossible or irrelevant state combinations.
- Define content properties and icon slots where appropriate.
- Use nested instances when they improve consistency.
- Use component sets for coherent variant families.
- Avoid redundant boolean properties and mutually contradictory settings.

### 4. Figma construction rules
- Use Auto Layout for content-driven structures.
- Set appropriate resizing and constraints.
- Use responsive frames and test content growth.
- Use consistent names and hierarchy.
- Add descriptions to components and variables.
- Prefer instances over detached duplicates.
- Use token references instead of arbitrary local fills, strokes, text styles, radii, and spacing.
- Organize components into clear sections and family groupings.
- Use a documentation section for every component: description/rules first, visual matrix/specimens second.
- Keep the approved page order, with a `-` divider page between each pair: 🌸 Cover, 🎨 Foundations, 🧩 Components, 📘 Handoff & Documentation.
- Lay out the Components page as one row of titled columns with identical widths, padding and gaps, and give every component its own handoff sheet (see `references/figma-structure.md`).

### 5. Component specimen matrix
For each component, show relevant:
- Variants.
- Sizes/densities.
- Interaction states.
- Icon configurations.
- Content examples.
- Validation/feedback states.
- Platform differences.
- Responsive behavior.

The matrix must be complete enough to communicate the system, but must not become a Cartesian product of every property. Select representative combinations and explain the property model.

### 6. Handoff documentation
For every component document:
- Name, purpose, category, atomic level.
- Anatomy and slots.
- Dimensions and sizing rules.
- Internal padding and spacing.
- Layout/resize behavior.
- Usage and anti-patterns.
- Variants, properties, and states.
- Accessibility.
- Tokens used.
- Platform differences.
- Related components and dependencies.
- Implementation notes and limitations.

### 7. Accessibility
Use WCAG 2.2 AA as the default proposed evaluation baseline unless the owner approves another target. Evaluate:
- Contrast.
- Focus visibility.
- Keyboard behavior.
- Accessible naming and labels.
- Error/help text associations.
- Touch target suitability.
- Non-color state communication.
- Reduced motion where relevant.

Do not claim compliance based only on visual inspection. Record what was actually tested.

### 8. Quality assurance
Read `references/quality-checklist.md`. Verify actual Figma output using available integration reads/inspection. Report unsupported operations and unverified properties. Do not claim completion until the checks are performed.

## Required outputs

- Foundations page and token documentation.
- Components page with relevant component sets and visual specimen matrices.
- Handoff & Documentation page.
- Canonical token source or a clear mapping to it.
- Component inventory and omissions report.
- Figma QA report.
- Updated project state and approval log.

## Stop conditions

Stop and request owner input if:
- Brand evidence is contradictory or insufficient.
- A required visual decision is Unknown.
- Figma permissions or integration capabilities are insufficient.
- A proposed design change materially affects approved branding.
- An approved component/token must be changed.
- A required platform behavior cannot be inferred safely.

## Verification

Before any component or final approval, follow `references/verification.md` in full.
