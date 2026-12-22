# WORKFLOW.md — End-to-End Workflow

## Overview

`Intake → Discovery → Research → Foundations → Component Design → Figma QA → Figma Approval → Storybook Planning → Implementation → QA → Final Approval → Handoff`

No phase may be skipped. Approval gates are hard stops.

## Phase 0 — Environment and project setup

### Actions
- Inspect repository and existing project files.
- Inspect available Claude Code tools/integrations and their documented capabilities.
- Verify Figma access and target workspace/file permissions.
- Identify available research/browser tools.
- Do not install dependencies, create remote resources, publish libraries, or overwrite assets without permission.
- Create `project/<name>/PROJECT-STATE.md`, `project/<name>/SOURCE-REGISTER.md`, `project/<name>/DECISION-LOG.md`, and `project/<name>/OMITTED-COMPONENTS.md`.

### Exit criteria
- Tool capability and access report exists.
- Project owner understands any blockers.
- No unsupported capability is assumed.

## Phase 1 — Discovery

### Actions
Ask the Discovery questions from `INSTRUCTIONS.md`. Gather product, audience, platform, design-system, technology, delivery, and governance requirements. Ask for explicit platform selection every project.

### Outputs
- `project/<name>/DISCOVERY.md`
- `project/<name>/PROJECT-STATE.md`
- Initial scope and risk register.
- Unanswered questions list.

### Gate 1 — Discovery approval
Present:
- Product/audience summary.
- Selected platforms and theme scope.
- Goals, constraints, and deliverables.
- Known unknowns and risks.
- Proposed research plan.

Do not start detailed design-system construction until approved.

## Phase 2 — Research and evidence mapping

### Actions
- Inspect official sources first.
- Inspect social, app listings, public documentation, reviews, and portfolio/community sources where relevant.
- Use competitors only for market context.
- Capture visual and behavioral evidence: typography, color, spacing, layout, components, interaction, responsive patterns, accessibility signals, content patterns.
- Record source URLs, dates, evidence, confidence, and supported conclusions.
- Separate direct observation from interpretation.
- Do not infer hidden states from static screenshots.

### Outputs
- Source register.
- Visual/behavioral audit.
- Evidence map.
- `Verified / Inferred / Proposed / Unknown` decision inventory.
- Component relevance assessment and initial omissions report.

### Gate 2 — Research approval
Present the evidence, gaps, inferred patterns, proposed interpretations, component categories likely to be relevant, a one-page outline of the planned token and text style structure, and the list of components that would be left out, with reasons. Ask the owner which of them to omit and omit only those they agree to. Obtain approval before defining Foundations.

## Phase 3 — Foundations and token architecture

### Actions
- Define the token naming convention and three-layer architecture.
- Create full palette ramps and status colours per `foundations-completeness.md`; label generated steps.
- Define semantic roles and theme mapping.
- Define typography, spacing, sizing, grids, breakpoints, radii, borders, elevation, motion, and other relevant foundations.
- Define DTCG-compatible canonical token representation.
- Define applicable code exports based on approved technology/platform.
- Decide whether a second theme should be proposed. Never implement it without approval.
- Create Figma Foundations page and token documentation.

### Outputs
- Token architecture specification.
- Canonical token JSON.
- Export mapping and code syntax.
- Foundations page.
- Token index (every semantic token with its reference and value).
- Token QA and coverage report.

### Gate 3 — Foundations approval
Show token naming, examples, theme behavior, scales, code syntax, known inferred/proposed values and the coverage report. Do not request approval while a required item is missing without a recorded reason. Do not build component families until approved.

## Phase 4 — Component design in Figma

### Actions
For each relevant component category:
1. Confirm category scope and evidence.
2. Define anatomy and atomic-design level.
3. Define minimal rational property model.
4. Define variants and states.
5. Map every visual property to tokens.
6. Build responsive/platform behavior.
7. Apply accessibility requirements.
8. Create Figma components, sets, properties, and nested instances where appropriate.
9. Create component documentation and visual specimen matrix.
10. Run category QA.

### Category-level gate
After each category, present:
- Components created.
- Variants/states and rationale.
- Property/API summary.
- Token mapping.
- Accessibility/responsive notes.
- Omissions and reasons.
- QA findings.

Wait for explicit approval before starting the next category. Changes to approved categories require a separate change request.

## Phase 5 — Figma integration and final QA

### Actions
- Verify all pages and page order.
- Verify variables, modes, collections, styles, and token references.
- Verify component sets, properties, variants, nested instances, and descriptions.
- Check Auto Layout, constraints, resizing, responsive frames, and naming.
- Check documentation completeness and links.
- Check no unsupported visual values or unapproved proposals were silently introduced.
- Check accessibility annotations and contrast where measurable.
- Verify Figma file through actual integration reads or inspection.

### Gate 4 — Final Figma approval
Present Figma link, page map, component inventory, token inventory, omissions, QA report, limitations, and pending decisions. Obtain explicit final approval. Storybook is blocked until this gate passes.

## Phase 6 — Storybook planning

### Actions
- Inspect existing repository, package manager, framework, language, lint/test setup, and build tooling.
- If no codebase exists, recommend a stack based on selected platform and project requirements.
- Propose Storybook version/configuration compatible with the selected framework.
- Define package architecture, token consumption, component API, documentation structure, testing strategy, and deployment approach.
- Map each approved Figma component to its code implementation.
- Identify any design-to-code gaps and request approval.

### Gate 5 — Storybook plan approval
Obtain explicit approval for framework, language, package manager, architecture, component scope, testing, and deployment plan before coding.

## Phase 7 — Storybook implementation

### Actions
- Implement token pipeline and relevant code exports.
- Implement components in approved scope.
- Match Figma anatomy, properties, variants, states, responsive behavior, and accessibility.
- Create meaningful stories, Controls/Args, docs, examples, and edge cases.
- Add tests and visual regression checks where tooling permits.
- Document installation, integration, theming, tokens, contribution, and versioning.
- Do not publish/deploy without separate explicit approval.

### Outputs
- Reusable component library.
- Storybook documentation.
- Token exports.
- Tests and build output.
- Implementation mapping and known limitations.

## Phase 8 — Storybook QA

### Actions
- Run formatting, lint, type checks, tests, and production build where configured.
- Verify stories render and Controls work.
- Check keyboard navigation, focus, labels, error states, and contrast.
- Check responsive layouts at approved targets.
- Compare implementation to approved Figma.
- Verify no unauthorized design deviations.
- Report skipped tests and why.

### Gate 6 — Storybook final approval
Real phone and screen reader testing is not required (RULES.md rules 74 to 76); if it was not done, say so in this package.

Present implementation summary, Storybook access/run instructions, QA results, deviations, known limitations, and release readiness. Obtain explicit approval.

## Phase 9 — Handoff

Deliver:
- Figma link and page map.
- Canonical DTCG token files and relevant generated exports.
- Storybook URL or local run instructions.
- Repository instructions.
- Component/token documentation.
- Source register and evidence traceability.
- Omitted component report with reasons.
- QA/accessibility results and test limitations.
- Approval and decision logs.
- Version, change summary, and known issues.

After final approval, move `project/<name>/` from `drafts` to `projects` and check there that the tests and builds still pass (RULES.md rules 77 to 82).

## Change control

Any request affecting an approved foundation, token, component API, visual treatment, technology choice, or deliverable scope must be recorded as a change request. Explain impact, identify affected assets, propose options, and wait for approval before implementation.
