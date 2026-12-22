# Foundations — TSVIT Lingerie (version 0.2)

Status: approved by Khris at Gate 3, 2026-12-22. Version 0.1 was returned with changes: incomplete colour scales, no status colours, incomplete text system, tokens hard to track.

- Canonical tokens: `tokens/*.tokens.json`
- Lookup table of every semantic token: `TOKEN-INDEX.md`
- Figma: "TSVIT DESIGN SYSTEM", pages 🌸 Cover and 🎨 Foundations (divider pages named `-` between all pages; the Cover canvas colour matches the cover)

## Structure
Reorganised on 2026-12-22 to the collection layout Khris showed.

| Figma collection | JSON file | What is in it | Modes | Count |
|---|---|---|---|---|
| 🎨 Color / Primitive | `color-primitive` | Raw colour scales, hidden from pickers | Value | 67 |
| 🎨 Color / Semantic | `color-semantic` | Colour roles | Light | 149 |
| 📐 Spacing | `spacing` | Spacing, sizes, shape, grid, motion, layers | Mobile, Desktop | 93 |
| 🔤 Typography | `typography` | Font values, text metrics, font per language | Mobile EN, Desktop EN, Mobile UA, Desktop UA | 115 |
| 🧩 Components | `components` | Component tokens, added with each component group | Light | 316 |

In Figma the raw values inside Spacing and Typography sit in a `primitive/` group. There are 105 text styles (`text-styles`), 3 elevation effect styles and 3 grid styles.

## Naming
Colour: `color/<element>/<role>/<variant>`.
- element: bg, text, icon, border
- role: neutral, brand, accent, inverse, success, warning, error, info; page-wide: surface, content, link, disabled, focus
- variant: subtle, default, solid, strong, on-solid, secondary; states: hover, pressed, selected, visited

Other tokens: `<category>/<group>/<name>`, for example `space/layout/gutter`. Figma uses slashes, JSON references use dots, CSS uses `--tsvit-` with hyphens.

State coverage: default, hover and pressed are colour tokens for every role; selected for neutral and brand; disabled and focus are shared; error, success, warning and info are roles. Loading and read-only need no colour of their own and are defined with the components.

## Text system
Display (Large, Medium, Small), Heading (H1 to H6), Body (B1 to B6), Label and Link (Large, Medium, Small), each in Light, Regular, Medium, SemiBold and Bold. The Collection text styles (Space Mono) were removed at Khris's request on 2026-12-22.

## Verified and proposed
Verified from the brand file: wine 500 to 900; neutral 0, 100, 200, 800, 900; Space Grotesk; Space Mono in the brand file (not used in the system); capitals with wide spacing; square corners; flat surfaces.
Proposed: all other colours, the four status families, all sizes and weights, spacing, motion, layers, shadows, breakpoints, Inter for Ukrainian.

## Checks run
| Check | Result |
|---|---|
| References between tokens | None missing |
| Figma compared with the token definitions (420 variables and 105 text styles at approval) | Identical names and references |
| Contrast, 132 text and outline pairs | All pass (listed in `TOKEN-INDEX.md`) |
| Colours on the Foundations page linked to variables | All |
| Text on the Foundations page using a shared style | All |

## Limitations
- Line heights in the composite JSON text styles are ratios taken from the desktop value; the exact pixel token is in the metadata.
- Space Grotesk has no named SemiBold style in Figma; weight 600 uses the variable font.
- Easing curves are not defined yet.
- Contrast is calculated. No accessibility conformance is claimed.
