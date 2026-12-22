# Foundations — TSVIT Lingerie

Status: submitted for Gate 3 approval, 2026-12-22. Gate 2 approved by Khris, 2026-12-22.

- Canonical tokens: `tokens/tokens.json`
- Figma: "TSVIT DESIGN SYSTEM", pages Cover and 🎨 Foundations

## Architecture
| Layer | Figma collection | Modes | Count |
|---|---|---|---|
| Primitives | Primitives (hidden from pickers) | Value | 45 |
| Semantic colour | Color | Light | 23 |
| Semantic layout and text sizes | Layout | Mobile, Desktop | 29 |
| Semantic fonts | Language | English, Ukrainian | 3 |
| Text styles | 11 local text styles | Follow Layout and Language | 11 |

Component tokens are added with each component category, after this gate.
Names use slashes in Figma, dots in JSON references and `--tsvit-…` in CSS. Every token has a description, evidence status, source and CSS name in the JSON.
Only CSS names are defined. Other export formats depend on the Storybook technology decision.

## Decisions for approval
1. Palette: five wine reds and four neutrals from the brand file. Two greys (#666666, #808080) and two transparent values are Proposed. No 0 to 900 scale was generated.
2. Near-black is #202020 (posts, website concept), not #2A2A2A (brand board). White is #FFFFFF.
3. Fonts: Space Grotesk (English), Inter (Ukrainian), Space Mono (collection names in English). Ukrainian is a mode, so each text style serves both languages.
4. Text sizes, spacing steps and breakpoints are Proposed. The 64 margin, 24 gap, 64 header, 16 navigation text, and 16 and 24 icon sizes come from the website concept.
5. Error uses the bright red #BA002F and must always have an icon and text, because it is close to the brand red. No success or warning colour is added.
6. Square corners, no shadows.

## Breakpoints (Proposed)
| Range | Columns | Margin | Gap |
|---|---|---|---|
| 360 to 767 | 4 | 16 | 16 |
| 768 to 1023 | 8, mobile layout | 32 | 16 |
| 1024 and wider | 12, content up to 1440 | 64 | 24 |

The 768 to 1023 margin is not a token mode yet.

## Checks run
| Check | Result |
|---|---|
| References in the JSON | No missing references |
| Unused or duplicate primitives | None |
| Figma compared with the JSON (111 names, values, references, CSS names, text styles) | Identical |
| Descriptions and picker scopes on all variables | Complete |
| Colours on the Foundations page linked to variables | All |
| Contrast of text pairs | All at least 4.5. Control outline #808080 is 3.95 on white and 3.57 on #F3F4EF, above the 3.0 needed |
| Longest certificate headline word in Ukrainian on a 390 phone | Fits: 309 of 358 px. At 360 it also fits (328 available) |

## Limitations
- DTCG cannot express letter spacing relative to text size. The value is kept as `letterSpacingEm` in the metadata.
- Line height, font weight and letter spacing are set in the text styles, not as variables.
- Motion has no evidence and is left out.
- Contrast is calculated. No accessibility conformance is claimed.
