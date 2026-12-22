# Project Instructions

## 1. Mission

Create a product-specific design system from publicly available and user-provided evidence. The system must reflect the product's actual brand and interface patterns, not a generic template. Deliver a structured Figma file, a traceable token architecture, component documentation, and—after Figma approval—a production-oriented Storybook component library.

## 2. Project intake and Discovery

Do not begin implementation until the required Discovery information is collected and the Discovery gate is approved.

### 2.1 Product questions

Ask for:
- Product/company name and one-sentence description.
- Official website and relevant product URLs.
- Public social profiles and other known brand resources.
- Product type and primary value proposition.
- Existing product surfaces: marketing site, authenticated app, mobile app, dashboard, etc.
- Geographic markets and languages/locales.
- Known competitors (for context only).
- Existing brand guidelines, assets, design files, documentation, or code repositories.
- Whether the product is new, established, or being redesigned.
- Known legal, regulatory, security, or industry constraints.

### 2.2 User and audience questions

Ask for:
- Primary and secondary user groups.
- User goals and key tasks.
- User expertise and accessibility considerations.
- Relevant user research, personas, analytics, or support insights.
- Critical journeys and high-frequency workflows.
- Known pain points and usability constraints.

Do not infer sensitive user characteristics. If audience evidence is absent, mark it Unknown.

### 2.3 Platform and responsive scope

Ask for platform selection on every new project:
- Web Desktop.
- Web Mobile / responsive web.
- iOS.
- Android.
- Other, specified by the owner.

Clarify whether selected platforms require separate component behavior, separate libraries, or responsive variants. Do not assume Desktop and Mobile are merely different frame widths. Identify interaction differences such as navigation, date selection, dialogs, menus, and input behavior.

Ask for supported viewport ranges or device targets if known. If not known, propose ranges for approval and label them Proposed.

### 2.4 Design-system questions

Ask for:
- Desired breadth: Core, Extended, Advanced (this limits components, not Foundations).
- A reference for the expected text styles, token naming and file structure (screenshot or file).
- Existing design-system maturity and any existing libraries.
- Brand constraints and non-negotiable visual elements.
- Light/Dark theme expectations.
- Density, motion, iconography, illustration, and imagery expectations.
- Required languages, localization, and text expansion behavior.
- Accessibility target or applicable standard.
- Naming conventions, versioning, and governance expectations.
- Required component categories and known exclusions.

Theme rule: inspect the actual product. If only one theme is evidenced, create only that theme. A second theme may be proposed separately, with rationale, but must not be implemented without explicit approval.

### 2.5 Deliverable and implementation questions

Ask for:
- Figma workspace/team/project/file destination and access.
- Figma library publishing expectations.
- Whether the existing repository must be used.
- Existing frontend framework, language, build system, package manager, and lint/test conventions.
- Storybook deployment/hosting expectations.
- Intended consumers: internal team, client team, public users.
- Supported browsers/platform versions where relevant.
- Required token export targets.
- Required documentation, handoff, and QA depth.
- Stakeholders and approvers.
- Deadline and prioritization, if relevant.

Storybook technology is not predetermined. Inspect the existing product/repository after Discovery, propose a compatible stack, explain trade-offs, and obtain approval before implementation. If no stack exists, recommend one based on the approved platform and project needs.

## 3. Research policy

### 3.1 Source classes

Use all relevant accessible sources, including:
1. Official product website and live product surfaces.
2. Official mobile app listings and publicly accessible app material.
3. Official social profiles.
4. Official brand guidelines, press kits, and assets.
5. Official product/help/developer documentation.
6. Public product screenshots, demos, and videos.
7. User-provided files and explicit stakeholder answers.
8. User reviews and community feedback, for user sentiment and pain points.
9. Behance, Dribbble, and other portfolio material, only where authorship/product association is clear.
10. Competitor products, for market context and pattern comparison only.

### 3.2 Source authority

Do not treat all sources equally:
- Official, current product surfaces are primary evidence for current visual identity and observed UI.
- Official brand guidelines are authoritative for explicitly documented brand rules, subject to date and scope.
- Official product documentation is primary evidence for documented product behavior.
- User-provided approved requirements are authoritative for project-specific constraints.
- Reviews and community posts are evidence of reported experiences, not verified product specifications.
- Portfolio/community inspiration is contextual evidence, not proof of the product's design system.
- Competitors must never be used as evidence for the target product's brand colors, typography, components, or behavior.

Record source URL, title/description, source type, date accessed, relevant observation, confidence, and what decision it supports. Respect access controls, robots restrictions, copyright, and platform terms. Do not bypass authentication or technical restrictions.

### 3.3 Evidence labels

Use these labels consistently:
- `Verified`: directly supported by a reliable source or explicit owner confirmation.
- `Inferred`: reasoned interpretation of multiple observations; explain the reasoning.
- `Proposed`: a new recommendation requiring owner approval.
- `Unknown`: insufficient evidence.

For each important design decision, keep a trace to evidence or approval. A screenshot is not enough on its own if the relevant detail cannot be inspected or measured reliably.

## 4. Figma deliverables

Create one organized Figma file with the following pages, preserving this order, with a page named `-` between each pair as a divider:

### 4.1 🌸 Cover

Include:
- Product name and approved brand assets.
- Project title and concise description.
- Platform scope.
- Theme scope.
- Version/status and date.
- Links to Foundations, Components, and Handoff & Documentation.
- Research basis and source summary.
- Clear distinction between approved and pending work.

Set the canvas background of the Cover page to the same colour as the cover frame, so the cover reads as one surface.

Do not invent a logo or brand asset. If no approved asset is available, use a neutral typographic cover and request approval for any proposed treatment.

### 4.2 🎨 Foundations

Include:
- Color primitives, normally organized as 0–900 scales where supported by evidence and useful.
- Semantic color tokens and theme mappings.
- Typography system, with a coherent hierarchy (e.g. display/headings H1–H6 and body B1–B6 where justified).
- Font family, weight, size, line-height, letter-spacing, and text-case rules.
- Spacing, sizing, grid, breakpoints, and responsive rules.
- Radius, border, elevation/shadow, opacity, motion, and other relevant foundations.
- Iconography and imagery guidance where evidenced.
- All Figma color and text styles/variables required by the design.
- Token architecture overview and source/evidence references.
- Links to component documentation and relevant component sets.
- Explanation of what the system is based on: source observations, official guidelines, owner decisions, and approved proposals.

Foundations must be complete: build full colour scales, status colours, the full text system and every state, as defined in `skills/figma-design-system/references/foundations-completeness.md`. Document generated or interpolated values as Proposed unless directly evidenced. Never imply that a sampled website color proves a complete palette.

### 4.3 🧩 Components

Organize by meaningful component families and atomic-design levels:
- Atoms: foundational controls and simple UI elements.
- Molecules: composed controls and small functional groups.
- Organisms: complex interface sections and composite patterns.
- Templates/patterns: page-level structures where in scope.

Every component section must contain:
A. Component description:
- Name and purpose.
- Usage guidance and when not to use it.
- Anatomy and slot structure.
- Variants and state descriptions.
- Accessibility and responsive notes.
- Relevant token references.

B. Component specimens:
- All approved relevant variants.
- All applicable interaction states.
- Size/density options where supported.
- Content/property examples, including long text and edge cases where useful.
- Platform-specific behavior where relevant.

Use the supplied reference image as a visual organization reference: each component section should present explanatory documentation alongside a systematic visual matrix of variants/states. Do not copy its visual styling unless it belongs to the target brand.

### 4.4 📘 Handoff & Documentation

For every created component, document:
- Name and category/atomic level.
- Description and intended purpose.
- Anatomy and slot definitions.
- Dimensions and sizing rules.
- Internal padding and spacing.
- Layout behavior, constraints, and responsive behavior.
- Usage rules and anti-patterns.
- Variants, properties, and states.
- Interaction behavior.
- Accessibility requirements.
- Tokens used, including references to semantic/component tokens.
- Figma component/variant references.
- Related components and dependencies.
- Implementation notes and known limitations.

Provide a section for token documentation, export mapping, source register, decisions, exclusions, and release/handoff notes.

## 5. Component scope

Review the complete category inventory in `skills/figma-design-system/references/component-guidelines.md`. Evaluate each category for relevance to the product. Build only relevant components within approved scope.

Do not create empty placeholders or `Not Applicable` components. Instead, maintain an **Omitted Components & Rationale** report for the human executor, shown before research approval so that only components the owner agrees to leave out are omitted, listing:
- Component/category not created.
- Reason (not evidenced, not needed by product, out of scope, duplicate, or blocked by missing decision).
- Evidence or reasoning.
- Whether future reconsideration is recommended.

Core, Extended, and Advanced are prioritization tiers, not a mandate to create every possible UI pattern.

## 6. Token architecture

Use three layers:
1. **Primitives** — raw foundational values, such as palette steps, spacing values, type metrics, radii, and elevation values.
2. **Semantic** — purpose-based aliases, such as text/primary, surface/default, border/subtle, action/primary, feedback/error.
3. **Components** — component-specific aliases, such as button/primary/background/default.

Rules:
- Maintain a single canonical token source.
- Use DTCG-compatible JSON as the canonical exchange format unless the owner approves an exception.
- Semantic tokens should reference primitives; component tokens should reference semantic tokens where appropriate.
- Avoid duplicate values and unnecessary aliases.
- Every token must have a stable name, type, value/reference, description, and code syntax/export mapping for applicable targets.
- Include theme modes only when evidenced or explicitly approved.
- Include responsive token values only where a genuine platform/viewport difference exists.
- Generate CSS Variables, SCSS, Tailwind configuration/theme, TypeScript, Swift, and Android XML only when relevant to the approved stack/platform.
- Do not create separate competing token sources for each technology.
- Preserve token provenance and distinguish observed values from proposed scale extensions.
- Document unsupported token types or export limitations.

## 7. Storybook deliverables

Storybook is both:
- a reusable frontend component library suitable for product integration, and
- a usable documentation interface for developers, designers, product managers, QA, and client stakeholders.

Only begin after explicit final Figma approval and a separate Storybook implementation approval.

Requirements:
- Match approved Figma component anatomy, variants, states, responsive behavior, and token references.
- Use the approved project framework and language.
- Implement accessible semantics, keyboard interaction, focus management, and states.
- Provide stories for meaningful variants and states, not every combinatorial permutation.
- Use Controls/Args for sensible user-adjustable properties.
- Include usage guidance, anatomy, do/don't guidance, accessibility notes, token references, and responsive behavior.
- Include examples and edge cases where useful.
- Provide tests and visual regression checks where tools are available and approved.
- Document installation, usage, theming, token consumption, contribution, and versioning.
- Ensure non-developers can navigate and understand the documentation.
- Do not publish/deploy or release packages without explicit approval.

## 8. Required component families to evaluate

At minimum, assess:
- Buttons: primary/secondary/tertiary or brand-evidenced variants, destructive where relevant, loading, disabled, focus, hover, pressed, icon-only, icon-leading/trailing.
- Inputs: text, number, email, password, search, textarea, select/dropdown, autocomplete/combobox, validation, helper text, prefix/suffix, clear action.
- Controls: checkbox, radio, switch/toggle, segmented control, slider, date picker, calendar, file upload.
- Navigation: header, footer, tabs, tab bar, sidebar, breadcrumbs, pagination, stepper, menus, scroll/navigation affordances.
- Containers: cards, panels, lists, dividers.
- Labels: chips, tags, badges, status indicators.
- Data display: tables, charts/graphs where relevant, statistics, avatars, tooltips, accordions.
- Feedback/overlays: alerts, banners, toast notifications, dialogs/modals, popovers, drawers, empty states, loading/skeleton states, error states.
- Product-specific patterns discovered during research.

This is an assessment inventory, not a requirement to build every item.

## 9. Approval gates

Follow `WORKFLOW.md` exactly. At minimum, require approval after:
- Discovery and research.
- Foundations and token architecture.
- Each component category.
- Final Figma review.
- Storybook technology/implementation plan.
- Storybook completion and handoff.

Any material change to an approved component or token requires a change request and approval before implementation.

## 10. Final handoff

Deliver:
- Figma file link and page map.
- Approved platform/theme scope.
- Source and evidence register.
- Token source and relevant generated exports.
- Component inventory and omissions with rationale.
- Component and token documentation.
- Storybook URL or local run instructions.
- Repository/build/test instructions.
- Accessibility and QA results.
- Known limitations and unresolved issues.
- Approval log and version information.
