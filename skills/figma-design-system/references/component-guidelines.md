# Component Guidelines

## Rational component API

A component API should expose only properties that represent meaningful, supported design or behavior differences. Avoid exposing implementation details or every CSS parameter.

Prefer:
- `variant`: a small approved set of visual intents.
- `size`: only when the product has meaningful size options.
- `state`: use actual interaction/state behavior; do not create a manual state prop in production components unless the design tool requires a specimen.
- `icon`: optional slot or leading/trailing icon property where supported.
- `label`, `helperText`, `errorText`: semantic content properties where applicable.

Avoid:
- Multiple booleans that can conflict.
- Separate components for every text/icon combination.
- Arbitrary per-instance color/radius/padding controls.
- Variants that have no evidence or approved rationale.

## State model

Assess relevant states for each interactive component:
- Default/rest.
- Hover (pointer contexts).
- Focus-visible.
- Pressed/active.
- Disabled.
- Loading/busy.
- Selected/checked.
- Invalid/error.
- Success/confirmation.
- Read-only.
- Empty, populated, and overflow content states where relevant.

Not every component uses every state. Document applicability.

## Component inventory to assess

### Actions
- Buttons: primary, secondary, tertiary/quiet, destructive if evidenced; sizes; icon-only; leading/trailing icon; loading; disabled; focus; pressed.
- Links and inline actions.
- Icon buttons and action menus.

### Form controls
- Text, email, number, password, search inputs.
- Textareas.
- Select/dropdown, combobox/autocomplete.
- Checkbox, radio, switch, segmented control.
- Slider/range.
- Date picker and calendar.
- File upload/dropzone.
- Validation, helper, hint, prefix/suffix, clear affordances.

### Navigation
- Header, footer, sidebar, mobile tab bar.
- Tabs, breadcrumbs, pagination, stepper.
- Menus, navigation lists, scroll affordances.

### Content and containers
- Cards, panels, list items, dividers, sections.
- Avatars and avatar groups.
- Chips, tags, badges, status indicators.

### Data display
- Tables, sorting/filtering/pagination patterns.
- Charts and statistical displays when product needs them.
- Tooltips, accordions, disclosure patterns.

### Feedback and overlays
- Alerts, banners, toasts.
- Modals/dialogs, popovers, drawers.
- Empty, loading/skeleton, error, and success states.

### Product-specific
Discover additional patterns from the product. Do not assume this inventory is exhaustive.

## Atomic Design

Use Atomic Design as a classification and composition aid:
- Atoms: basic controls, labels, icons, simple visual primitives.
- Molecules: compact combinations with a single purpose.
- Organisms: larger functional sections.
- Templates/patterns: reusable page structures when within scope.

Do not force every UI element into an artificial hierarchy. Keep composition understandable and avoid circular dependencies.

## Component section layout

Each section contains:
1. Documentation: purpose, usage, anatomy, property/variant explanation, states, accessibility, responsive notes, token mapping.
2. Visual specimens: organized matrix of relevant variants and states.
3. Implementation notes: dependencies, nested instances, platform differences, known limitations.

## Omission reporting

Do not create `Not Applicable` components. In `project/<name>/OMITTED-COMPONENTS.md`, list each assessed category/component not created and explain why. Show this list to the owner before research approval. Omit only what they agree to.
