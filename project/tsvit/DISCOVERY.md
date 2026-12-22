# Discovery — TSVIT Lingerie

Status: owner answers received 2026-12-22. Gate 1 approved by Khris, 2026-12-22. Later findings are in `RESEARCH.md`, which takes precedence.
Labels follow `INSTRUCTIONS.md` 3.3: Verified, Inferred, Proposed, Unknown.

## Project overview
- Product: TSVIT Lingerie, a clothing brand selling lingerie (Verified, S1)
- Official URL: https://www.instagram.com/tsvit_lingerie/ (Verified, S1). Website: no live site found. Two desktop website concept frames exist in the brand file (S6).
- Positioning: "Ти — головна героїня. Одягайся відповідно. Розкішна білизна. Без вибачень." (Verified, S1)
- Ordering: through Instagram Direct (Verified, S1)
- Project owner and approver: Khris (assumed; stated to the owner and not contradicted)

## Platforms
- [x] Web Mobile (first)
- [x] Web Desktop
- [ ] iOS, Android: out of scope

Approved purpose: an online shop.

## Product and audience
- Primary users: women aged about 18 to 50, successful, confident and well paid, who want to feel sexy and confident every day (Verified, owner)
- Secondary users, research, pain points: Unknown
- Critical journeys: Proposed as browse collections, view a product, choose a size, add to basket, check out. The concept frames evidence favourites, account and basket.
- Interface languages: Ukrainian and English (Verified, owner)

## Brand observations

### Colour
The brand file (S6, sRGB) is authoritative. It replaces the earlier screenshot readings, which agreed with it closely.

| Colour | Where | Status |
|---|---|---|
| #800020 wine red | Brand board, "Red" style, logo, posts | Verified, primary |
| #FFFFFF white | "White" style, posts | Verified |
| #202020 near-black | Style named "Gray", post text | Verified |
| #2A2A2A near-black | Brand board | Verified, conflicts with #202020 |
| #ECECEC light grey | Brand board, labelled white | Verified, conflicts with the "White" style |
| #F3F4EF warm off-white | Post backgrounds | Verified |
| #590419, #4B0013 deep wine | Post and concept backgrounds | Verified |
| #BA002F bright red | Website concept headline | Verified |
| #0F1C24 dark blue-black | Post backgrounds | Verified, campaign use |
| #800022, #4B0000 | Packaging | Verified, near-duplicates of the wine reds |

Sale red, navy and sand were seen in screenshots only and are treated as campaign colours (Inferred).

### Typography
| Font | Used for | Cyrillic | Available to the Figma integration |
|---|---|---|---|
| FLOWRISE | Logo | Unknown | No |
| Mangro | Brand board display, large wordmark | Unknown (only Latin shown) | No |
| Helvetica, Helvetica Neue | Brand board text, tagline | Depends on the licensed version | No |
| Space Grotesk | Website concept, navigation and headlines | No (Google Fonts metadata) | Yes |
| Space Mono | Collection labels | No (Google Fonts metadata) | Yes |
| Manrope | Packaging text | Yes | Yes |

- Conflict: the brand board names Mangro and Helvetica, but the website concept uses Space Grotesk.
- Proposed: Space Grotesk for Latin text with Manrope for Ukrainian text, or Manrope throughout. To be decided at the Foundations gate.

### Website concept (S6)
Two 1440 x 1024 frames, "Desktop - 1" and "Desktop - 2" (Verified as a concept; approval status Unknown):
- Header 64 high, 64 side padding, white, thin bottom line. Logo on the left; "HOME", "OUR PRODUCTS" and favourites, account and basket icons on the right.
- Navigation text 16, 24 gap, 10 padding, square corners. Icons 16 inside 24.
- Hero on #4B0013 with a grainy, blurred #BA002F headline, and a white section with a large #202020 statement.
- No mobile layout, buttons, forms, product cards or states are shown.

### Layout and imagery
- Product card pattern: small wordmark on top, cut-out product in the centre, collection name below, plain background (Verified, S3, S4)
- Photography mixes white studio, steel backdrop, and flash or at-home shots (Verified)
- Symbol: four-pointed star used as a separator in the profile (Verified in text; status as a brand asset Unknown)

### Not evidence of the brand
The buttons, tabs, icons and navigation in the Instagram screenshots belong to Instagram. They must not be used as TSVIT interface patterns.

## Design-system scope
- Breadth: Core (approved)
- Theme: one light theme with wine-red sections (approved). No dark theme.
- Accessibility target: Proposed WCAG 2.2 AA

## Technology and delivery
- Figma destination: new file "TSVIT DESIGN SYSTEM" in the owner's Personal team (created, empty)
- Frontend stack and Storybook hosting: Unknown, decided at the Storybook planning gate

## Risks
1. Beyond the header, icons and headline styles, every interface component will be Proposed.
2. Space Grotesk and Space Mono have no Cyrillic, and Ukrainian is required.
3. The logo is live text in FLOWRISE, which the integration does not have. An outlined vector copy is needed to place it exactly.
4. This repository is public. Source screenshots, photos of people and file links are kept out of it.

## Proposed research plan (after Gate 1)
1. Resolve the colour and font conflicts above with the owner.
2. Review the remaining pages of the brand file (goods, packaging, posts, stories, certificates) for repeated layouts.
3. Assess component categories against the chosen platform and list omissions.
4. Present the findings for Gate 2 before any Foundations work.

## Approval
- Decision: Approved
- Approver: Khris
- Date: 2026-12-22
