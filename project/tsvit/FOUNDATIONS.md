# Foundations — TSVIT Lingerie (version 0.2)

Status: submitted for Gate 3 approval, 2026-12-22. Version 0.1 was returned with changes: incomplete colour scales, no status colours, incomplete text system, tokens hard to track.

- Canonical tokens: `tokens/*.tokens.json`
- Lookup table of every semantic token: `TOKEN-INDEX.md`
- Figma: "TSVIT DESIGN SYSTEM", pages Cover and 🎨 Foundations

## Structure
| Tier | JSON file | Figma collection | Modes | Count |
|---|---|---|---|---|
| 1. Primitives | `1-primitives` | 1 Primitives (hidden from pickers) | Value | 168 |
| 2. Colour roles | `2-semantic-color` | 2 Color | Light | 145 |
| 2. Spacing, size, shape, grid, motion, layers | `2-semantic-layout` | 2 Layout | Mobile, Desktop | 42 |
| 2. Text metrics | `2-semantic-typography` | 2 Typography | Mobile, Desktop | 72 |
| 2. Fonts | `2-semantic-language` | 2 Language | English, Ukrainian | 3 |
| Text styles | `3-text-styles` | 111 local text styles | follow the modes | 111 |
| 3. Component tokens | not yet | added with each component group | | 0 |

Also in Figma: 3 elevation effect styles and 3 grid styles.

## Naming
Colour: `color/<element>/<role>/<variant>`.
- element: bg, text, icon, border
- role: neutral, brand, accent, inverse, success, warning, error, info; page-wide: surface, content, link, disabled, focus
- variant: subtle, default, solid, strong, on-solid, secondary; states: hover, pressed, selected, visited

Other tokens: `<category>/<group>/<name>`, for example `space/layout/gutter`. Figma uses slashes, JSON references use dots, CSS uses `--tsvit-` with hyphens.

State coverage: default, hover and pressed are colour tokens for every role; selected for neutral and brand; disabled and focus are shared; error, success, warning and info are roles. Loading and read-only need no colour of their own and are defined with the components.

## Text system
Display (Large, Medium, Small), Heading (H1 to H6), Body (B1 to B6), Label and Link (Large, Medium, Small), each in Light, Regular, Medium, SemiBold and Bold. Collection (Large, Medium, Small) in Regular and Bold, because Space Mono has only those two.

## Verified and proposed
Verified from the brand file: wine 500 to 900; neutral 0, 100, 200, 800, 900; Space Grotesk; Space Mono; capitals with wide spacing; square corners; flat surfaces.
Proposed: all other colours, the four status families, all sizes and weights, spacing, motion, layers, shadows, breakpoints, Inter for Ukrainian.

## Checks run
| Check | Result |
|---|---|
| References between tokens | None missing |
| Figma compared with the token definitions (430 variables, 111 text styles) | Identical names and references |
| Contrast, 132 text and outline pairs | All pass (listed in `TOKEN-INDEX.md`) |
| Colours on the Foundations page linked to variables | All |
| Text on the Foundations page using a shared style | All |

## Limitations
- Line heights in the composite JSON text styles are ratios taken from the desktop value; the exact pixel token is in the metadata.
- Space Grotesk has no named SemiBold style in Figma; weight 600 uses the variable font.
- Easing curves are not defined yet.
- Contrast is calculated. No accessibility conformance is claimed.
