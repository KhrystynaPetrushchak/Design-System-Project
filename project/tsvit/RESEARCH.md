# Research — TSVIT Lingerie

Status: approved by Khris (Gate 2), 2026-12-22. Gate 1 approved by Khris, 2026-12-22.
Main source: S6, the owner's Figma file "TSVIT - Main". All pages were inventoried. Order stories, brand board, website concept, certificate and a product story were also inspected as images.

## Evidence map

### Logo
- The TSVIT wordmark is set in FLOWRISE, with the tagline "YOUR NEW WAY OF BEING YOURSELF" in the same frame (hidden or too faint to see in the render). The owner named this frame as the logo. Verified.
- An outlined vector was exported from it, so the font is not needed to place the logo. It is kept in the project files, not in this public repository.
- Certificates and one post use a different large wordmark in Mangro. Its role is Unknown. Proposed: decorative use only.

### Colour
| Colour | Evidence | Status |
|---|---|---|
| #800020 | Logo, "Red" style, brand board, certificates | Verified, primary |
| #38000F | English order stories, coming-soon posts, brief | Verified, darkest wine |
| #4B0013, #590419 | Website hero, stories, posts | Verified, mid-dark wine |
| #BA002F | Website concept headline | Verified, accent |
| #202020 | "Gray" style, posts, website concept | Verified. #2A2A2A appears on the brand board only |
| #FFFFFF | "White" style, website concept | Verified |
| #F3F4EF | Product posts and stories | Verified, product backdrop |
| #FFFAFA | Brief, coming-soon posts | Verified, document background |
| #ECECEC, #EBEBEB | Brand board, two posts | Verified, light grey |
| #0F1C24 | A few campaign posts | Verified, campaign only |

Calculated contrast (WCAG 2.x formula):

| Pair | Ratio | Use |
|---|---|---|
| White on #800020 | 10.83 | Text and buttons |
| White on #38000F | 17.87 | Text |
| #202020 on white | 16.29 | Text |
| #800020 on #F3F4EF | 9.80 | Text |
| White on #BA002F | 6.71 | Text and buttons |
| #BA002F on #4B0013 | 2.39 | Fails even for large text (3.0). Decoration only |

### Typography
| Font | Evidence | Ukrainian letters |
|---|---|---|
| Space Grotesk Medium | English stories and website concept | No |
| Helvetica Neue Medium | Ukrainian stories, the direct counterpart of the English ones | Yes, seen in use |
| Jura | Ukrainian letters, brief, early stories | Yes |
| Space Mono | Collection names, dates, "xoxo" | No |
| Sedgwick Ave | "With love, Tsvit Team <3" sign-off | No |
| Meow Script | "Love yourself" on certificates | No |
| Mangro | Large wordmark, certificate titles | Unknown |

- Observed rule: the same story is set in Space Grotesk for English and in Helvetica Neue for Ukrainian (Verified).
- Headlines are capitals with wide spacing: letter spacing 4 to 6 percent, line height 120 to 125 percent (Verified in posts and the website concept).
- Helvetica Neue is a commercial font, is not available to the Figma integration, and needs a web licence. Proposed substitute for Ukrainian: Inter (open source, has Cyrillic, available to the integration). This replaces the earlier suggestion of Manrope, which appears only on packaging. To be compared visually at Foundations.

### Layout and voice
- Square corners: no rounded frames or rectangles on the posts page, including the website concept (Verified).
- Flat surfaces: one shadow and one blur on the whole posts page (Verified).
- Product presentation: cut-out set centred on #F3F4EF, collection name in Space Mono above or below, small logo opposite (Verified).
- Bracketed titles and numbered steps: "STEP 01", "[DM US]" (Verified).
- Grainy blurred headline on dark wine (Verified, website concept).
- Voice: direct, warm, confident. Sign-offs "With love, Tsvit Team <3" and "xoxo" (Verified).

### Collections
Aura, Rose, Night, Flame, Bloom, Siren (Verified, Goods page). Black Flame, Red Flame, Red Siren and White Aura appear to be colour versions (Inferred).

### Shop rules that affect components
From the order stories (Verified as published by the brand):
- An order needs set name, size and delivery address.
- Prepayment by bank transfer confirms the order, and it ships the day payment clears.
- Lingerie can't be returned or exchanged, so size help before ordering matters.
- The team offers size advice in Direct.

Consequence (Proposed): size selection, a size guide and a clear no-returns notice are core parts of the product page. Online card payment is not evidenced.

### Unknown
Sizes and size chart, prices, delivery services, online payment, customer accounts, stock rules, mobile layout, all interaction states.

## Component relevance

Evidence: V = seen in TSVIT material, P = proposed because a shop needs it.

| Category | Components | Evidence |
|---|---|---|
| 1. Actions | Button, icon button, text link | V for icon button, P for the rest |
| 2. Product choice and forms | Text field, select, checkbox, radio, size selector, quantity stepper | P; size choice is evidenced as an order step |
| 3. Navigation | Header (desktop and mobile), mobile menu, footer, language switch | V for desktop header, P for the rest |
| 4. Product and content | Product card, price, badge, hero banner, step block, accordion, image gallery | V for product card style, hero, step block; P for the rest |
| 5. Feedback and overlays | Basket drawer, dialog (size guide), notice message, empty state | P |

Added by Khris on 2026-12-22 (23, all Proposed: the shop evidence does not show them): search field and results; card payment form; tabs, breadcrumbs, pagination, sidebar, bottom tab bar; account pages, password field; checkout stepper; switch, slider, segmented control, date picker, file upload, number field, combobox; textarea; skeleton loading; avatar, tooltip, popover; gift certificate card.

47 components in total. Each category needs separate owner approval. Omissions are in `OMITTED-COMPONENTS.md`.
