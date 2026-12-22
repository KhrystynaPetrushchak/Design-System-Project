# Foundations Completeness Standard

Foundations are built complete in every project. The Core, Extended and Advanced tiers limit which components are built, never how complete the foundations are. Values without brand evidence are generated, labelled `Proposed`, and approved at the Foundations gate. Missing evidence is a reason to label a value, not to leave it out.

The owner may reduce any item below. Record the reduction in the decision log.

## Before building
- Ask whether the owner has a reference for the expected style list, token naming or file structure. A reference overrides the defaults here.
- Include a one-page outline (collections, naming grammar, colour families, text style tree) in the Gate 2 package, so structure is agreed before anything is built.

## Colour
- Primitive scales 50–900 (plus 0 for neutral) for every brand family and neutral.
- Status families with full scales: success, warning, error, information. They must stay distinguishable from the brand colours.
- Alpha values needed for overlays and for surfaces on brand colour.
- Semantic roles for background, text, icon and border, for: neutral, brand, accent (if any), inverse, success, warning, error, information.
- States where they apply: default, hover, pressed, selected, disabled, focus. Links also have visited.
- Page-wide roles: surfaces (page, subtle, raised, overlay), content text (primary, secondary, placeholder).
- Contrast calculated for every intended text, icon and outline pair.

## Typography
Named `Group/Level/Weight`:

| Group | Levels |
|---|---|
| Display | Large, Medium, Small |
| Heading | H1–H6 |
| Body | B1–B6 |
| Label | Large, Medium, Small |
| Link | Large, Medium, Small |

Each level has Light, Regular, Medium, SemiBold and Bold. A weight the font does not offer is listed as a limitation, not silently dropped. Add a brand-specific group (for example, one for collection names) only if the owner asks for it. Font family, size, line height, weight and letter spacing are variables bound to the styles. Check every required language renders.

## Other foundations
- Spacing and size scales, radius, border width, breakpoints and grid styles.
- Elevation, motion duration and easing, and layer (z-index) tokens.
- Icon sizes and minimum touch target.

## Token structure
- Three tiers: primitive, semantic, component. Designs and components never use primitives directly.
- One naming grammar, written on the Foundations page. Colour: `color/<element>/<role>/<variant-or-state>`. Other tokens: `<category>/<group>/<name>`.
- Comparable roles have the same variants. A gap in the matrix needs a stated reason.
- Unless the owner's reference says otherwise, use these variable collections, with one JSON file for each that holds tokens:

| Collection | Holds | Modes |
|---|---|---|
| 🎨 Color / Primitive | Raw colour scales | one |
| 🎨 Color / Semantic | Colour roles | one per theme |
| 📐 Spacing | Spacing, sizes, shape, grid, motion, layers | one per screen size |
| 🔤 Typography | Font values and text metrics | screen size and language |
| 🧩 Components | Component tokens, added with each component | one per theme |

- Raw values inside Spacing and Typography sit in a `primitive/` group.
- A generated token index lists every semantic token, its CSS name, the primitive it points to and its value.
- Primitives are hidden from Figma pickers; every variable has a scope, description and code syntax.

## Gate 3 coverage report
Present counts and gaps for: colour families and steps, semantic roles by state, text styles by group and weight, other foundation categories, contrast results, and a Figma-versus-JSON comparison. Do not request approval while an item is missing without a recorded reason.
