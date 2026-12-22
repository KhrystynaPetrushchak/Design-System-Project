# Components — TSVIT Lingerie

Figma: "TSVIT DESIGN SYSTEM", page Components. Tokens: `tokens/components.tokens.json`.

## Layout standard (from Khris's example, 2026-12-22)
- Components page: one Figma section per category (Actions, Inputs, ...). Each component sits in its category, for example dropdowns under Inputs.
- One left to right row: one section per group, top aligned, 200 apart, each with a title banner above its stacked "<Name> — Spec" frames. Overview table frames are kept but hidden (owner example, 2026-12-22).
- Banners and spec frames are 2408 wide; section padding and the gap between frames are 80.
- The main generator docs still describe the earlier rows with overview tables; update them when the owner is happy with this layout.
- Handoff page: one sheet per component (preview, usage, anatomy, properties, tokens, states, keyboard, content, dev API), following the owner's example.
- A spec frame: doc header (breadcrumb, title, description, chips) over a grid. Columns: Light and Wine backgrounds, each Medium, Small, Large. Rows: state, then style or type. Below: property combinations for every style and size on both backgrounds.

## Category 1: Actions (approved 2026-12-22)

| Component | Styles | States | Variants | Options |
|---|---|---|---|---|
| Button | Primary, Secondary, Tertiary | Default, Hover, Pressed, Focus, Disabled, Loading | 108 | Label, leading icon, trailing icon |
| Icon button | Primary, Secondary, Tertiary | the same plus Selected | 126 | Icon |
| Text link | Default, Neutral | Default, Hover, Pressed, Focus, Visited, Disabled | 72 | Label, trailing icon |

Every style exists on light and on wine backgrounds. Heights: Large 56, Medium 48, Small 40. 14 line icons (Proposed) sit in their own Icons section.

## For implementation
- Small buttons (40) need a 44px hit area in code.
- Loading keeps the label and sets `aria-busy`; repeat clicks are blocked.
- Icon buttons need an accessible name. Selected maps to `aria-pressed`.
- Disabled links lose the underline and are not focusable.
- Focus is a 2px ring with a 2px gap, shown for keyboard focus.

## Checks run
| Check | Result |
|---|---|
| Unlinked colours or unstyled text in the Actions section | None |
| Text and icon contrast, 258 enabled variants | All pass |
| Component tokens in Figma compared with JSON | Identical (155 tokens) |

## Category 2: Inputs (approved 2026-12-22)

23 spec sheets and 1,065 variants in the Inputs section.

| Component | Types | States | Variants |
|---|---|---|---|
| Text field | Input, Text area | Default, Hover, Focus, Filled, Disabled, Readonly, Error | 84 |
| Password field | Hidden, Shown | same | 84 |
| Number field, Search field | one each | same | 42 each |
| Dropdown, Combobox, Date picker | one each | same plus Open | 48 each |
| List item | Single, Multiple | Default, Hover, Pressed, Focus, Selected, Disabled | 72 |
| Day cell | Day | plus Today, Range middle, Outside | 54 |
| Dropdown list, Search results, Calendar | panels | item counts, loading, empty, range | 4, 3, 2 |
| Checkbox | Unchecked, Checked, Indeterminate | Default, Hover, Pressed, Focus, Disabled, Error | 108 |
| Radio button, Switch | Off, On | same | 72 each |
| Size option, Segment | one each | Default, Hover, Pressed, Focus, Selected, Disabled | 36 each |
| Size selector, Segmented control | groups | default, selected, error; 2 to 4 items | 3 each |
| Slider | Single, Range | Default, Hover, Pressed, Focus, Disabled | 60 |
| Quantity stepper | Min, Middle, Max | same | 90 |
| File upload | Drop zone | Default, Hover, Focus, Dragging, Disabled, Error | 36 |
| File item | File | Uploading, Uploaded, Error | 18 |

### For implementation
- Every field has a visible label, tied to its helper and error text.
- Errors use an icon and words, not colour alone. An out of stock size is struck through.
- Controls smaller than 44px need a 44px hit area in code.
- Dropdown, combobox and date picker close on Escape and support arrow keys.
- Size labels XS to XL are placeholders until the size chart arrives.

### Checks run
| Check | Result |
|---|---|
| Unlinked colours or unstyled text in the Inputs section | None |
| Text contrast, 1,723 enabled text layers | All 4.5:1 or higher |
| Component tokens in Figma compared with JSON | Identical (316 tokens) |

Icon and border contrast and keyboard behaviour are not tested yet. The last is for Storybook.

## Category 3: Navigation (approved 2026-12-22)

16 spec sheets and 508 variants in the Navigation section.

| Component | Types | States or variants |
|---|---|---|
| Header, Footer | Desktop, Mobile | Light, Wine |
| Mobile menu, Sidebar, Logo | one each | Light, Wine |
| Bottom tab bar | four selected destinations | Light, Wine |
| Tabs, Breadcrumbs, Pagination | 2 to 4 tabs; 2, 3, collapsed levels; first, middle, last page | Light, Wine |
| Nav item, Menu item, Tab | Top/Side, Link/Expandable, Text/Count | Default, Hover, Pressed, Focus, Selected, Disabled |
| Page number | Number | same |
| Bottom tab item | Home, Search, Saved, Bag | Default, Hover, Pressed, Focus, Selected |
| Breadcrumb item, Language switch | Link/Current, UA/EN | Default, Hover, Pressed, Focus |

Destination names and footer links are Proposed. The no returns notice comes from the brand's published order rules.

### For implementation
- The current page uses `aria-current="page"` and a bar, not colour alone.
- Tabs use the tab list pattern with arrow keys. The mobile menu traps focus and closes on Escape.
- Controls smaller than 44px need a 44px hit area in code.

### Checks run
| Check | Result |
|---|---|
| Unlinked colours or unstyled text in the Navigation section | None |
| Text contrast, 688 enabled text layers | All 4.5:1 or higher |
| Component tokens in Figma compared with JSON | Identical (351 tokens) |

Icon and border contrast and keyboard behaviour are not tested yet.

## Category 4: Product and content (approved 2026-12-22)

11 spec sheets and 260 variants.

| Component | Types | States or variants |
|---|---|---|
| Product card | Set | Default, Hover, Pressed, Focus, Disabled (sold out), Loading |
| Gift certificate card | Certificate | Default, Hover, Pressed, Focus, Selected, Disabled |
| Price | Regular, Sale, From | Default, Disabled |
| Badge | New, Sale, Neutral, Sold out | Default |
| Accordion item | Closed, Open | Default, Hover, Pressed, Focus, Disabled |
| Avatar, Skeleton | Initials/Icon; Text/Image/Card | Default, Hover, Focus; Default |
| Hero banner, Order steps, Image gallery | Desktop, Mobile | Light, Wine |
| Accordion | stack | Light, Wine |

Prices, amounts, photos and hero wording are placeholders or proposals. Order steps follow the brand's published ordering rules.

Space Grotesk has no hryvnia sign, so prices are written with UAH.

### Checks run
| Check | Result |
|---|---|
| Unlinked colours or unstyled text in the section | None |
| Text contrast, 338 enabled text layers | All 4.5:1 or higher |
| Component tokens in Figma compared with JSON | Identical (414 tokens) |

## Category 5: Feedback and overlays (approved 2026-12-22)

7 spec sheets and 110 variants: Basket drawer, Dialog (size guide, confirm), Bag item, Notice, Empty state, Popover, Tooltip.

Messages and wording are proposals. Size table values wait for the owner's size chart.

### For implementation
- Dialog and drawer trap focus, close on Escape and return focus to the trigger.
- Notices are announced to screen readers. Tooltips also open on keyboard focus.

### Checks run
| Check | Result |
|---|---|
| Unlinked colours or unstyled text | None |
| Text contrast, 284 enabled text layers | All 4.5:1 or higher |
| Component tokens in Figma compared with JSON | Identical (444 tokens) |

## Category 6: Checkout and account (approved 2026-12-22)

5 spec sheets: Checkout stepper, Checkout step, Card payment form, Account pages (sign in, register, reset password, profile, orders), Order row.

Card payment and accounts are proposals: the shop evidence shows bank transfer only and no accounts.

### For implementation
- Card fields come from the payment provider; card data never touches the shop's own server.
- The stepper marks the current step with `aria-current="step"`.

## Whole page check (2026-12-22)
| Check | Result |
|---|---|
| Spec sheets and variants | 65 and 2,371 |
| Unlinked colours or unstyled text | None |
| Text contrast, 3,599 enabled text layers | All 4.5:1 or higher |
| Component tokens in Figma compared with JSON | Identical (481 tokens) |

Icon and border contrast, keyboard behaviour and screen readers are not tested yet.
