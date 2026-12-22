# Final handoff — TSVIT Lingerie

Figma file "TSVIT DESIGN SYSTEM". Status: all component categories and the final file approved (Gate 4, 2026-12-22).

## Page map
| Page | Contents |
|---|---|
| 🌸 Cover | Name, version, status, logo |
| 🎨 Foundations | Colour, type, spacing, grid, effects |
| 🧩 Components | One row of columns, one per group, each with a title banner above its spec sheets (overview tables hidden) |
| 📘 Handoff & Documentation | Start here (overview, token map, responsive rules, accessibility), records, one handoff sheet per component (65) |

## Where things are
- Component handoff sheets: the Handoff page, grouped as on the Components page. Each has preview (light and wine), usage, anatomy and spacing, properties, tokens, states, keyboard and ARIA, content rules and a proposed dev API.
- Tokens: `tokens/*.tokens.json`, listed in `TOKEN-INDEX.md`.
- Inventory and checks: `COMPONENTS.md`.
- Sources, omissions, decisions: `SOURCE-REGISTER.md`, `OMITTED-COMPONENTS.md`, `DECISION-LOG.md`.

## Storybook library (version 0.4.0, approved at Gate 6 on 2026-12-22)
- Code and run instructions: `library/README.md` (`npm install`, `npm run storybook`). Nothing is published or deployed.
- Tokens: `tokens/*.tokens.json` (DTCG), built into CSS by `npm run tokens`.
- Checks at approval: 204 story tests with automated accessibility checks, lint, type check, library build and Storybook build passed; no story overflows a 360 wide screen.
- Deviations and limits of the code: see "Known limits" in `library/README.md`.

## Known limits and open items
- Size chart, prices, product photos and delivery services are not supplied.
- Keyboard, ARIA, motion and dev API on the handoff sheets are proposals.
- Wording is proposed; Ukrainian text is not written or tested in components.
- Card payment and accounts are proposals.
- Space Grotesk has no hryvnia sign; prices read UAH.
- Real phones and screen readers were not tested. Icon and border contrast and colours state by state were not measured. No accessibility conformance is claimed.
