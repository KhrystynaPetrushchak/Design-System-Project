# Storybook plan — TSVIT Lingerie

Status: **waiting for approval (Gate 5). No code has been written.** Everything here is Proposed.

## Stack
No frontend codebase exists for TSVIT, so this is a recommendation.

| Area | Choice | Latest on npm, checked 2026-12-22 |
|---|---|---|
| Framework | React, function components | 19.3.1 |
| Language | TypeScript 5.9 | 7.1.2 exists; 5.9 is chosen as the safer option for Storybook's prop docs (not verified against 7) |
| Build | Vite, library mode | 8.4.5 |
| Storybook | `@storybook/react-vite` with the a11y and Vitest add-ons | 11.1.0 |
| Styling | CSS Modules reading CSS variables | — |
| Tokens | Style Dictionary, from the DTCG JSON in `tokens/` | 5.8.1 |
| Tests | Vitest and Playwright | 5.1.2, 1.66.1 |
| Package manager | npm, with a committed lockfile | — |
| Fonts | Space Grotesk and Inter, self-hosted through `@fontsource` | — |

Compatibility between these versions is confirmed only once they are installed and the first build passes.

## Location and architecture
On the `drafts` branch, in `project/tsvit/library/`:

```text
src/components/<Name>/   <Name>.tsx, .module.css, .stories.tsx, .test.tsx, index.ts
src/tokens/generated/    built from ../tokens, never edited by hand
src/icons/               the 21+ line icons exported from Figma
src/index.ts             public exports
.storybook/
docs/                    installation, theming, contributing
```

- **Tokens:** primitive → semantic → component, output as CSS variables. A script fails the build if a component style contains a raw colour.
- **Theme:** one light theme. Wine sections use a `surface="wine"` prop, matching `Background=Wine` in Figma.
- **Responsive:** mobile first; desktop from the Figma breakpoints.
- **Text:** all visible strings are props, so Ukrainian and English can both be used. A Storybook toolbar switches sample text.
- **Accessibility:** native elements first; keyboard and ARIA as on the Figma handoff sheets. Target WCAG 2.1 AA, with no conformance claim from automated checks alone.
- **Versioning:** starts at 0.1.0, private package, changelog per release.

## Component scope: all 65 Figma component sets
Code names are PascalCase. Parts in brackets are used mainly inside their parent.

| Batch | Components |
|---|---|
| 1. Base and actions | tokens, fonts, Icon, Button, IconButton, TextLink |
| 2. Inputs | TextField, PasswordField, NumberField, SearchField, SearchResults, Dropdown, Combobox, DropdownList, (ListItem), DatePicker, Calendar, (DayCell), Checkbox, Radio, Switch, SegmentedControl, (Segment), Slider, SizeSelector, (SizeOption), QuantityStepper, FileUpload, (FileItem) |
| 3. Navigation | Header, MobileMenu, Footer, LanguageSwitch, Logo, BottomTabBar, (BottomTabItem), Sidebar, (NavItem), (MenuItem), Tabs, (Tab), Breadcrumbs, (BreadcrumbItem), Pagination, (PageNumber) |
| 4. Product and content | ProductCard, GiftCertificateCard, Price, Badge, ImageGallery, Hero, OrderSteps, Accordion, (AccordionItem), Avatar, Skeleton |
| 5. Feedback, checkout, account | BasketDrawer, BagItem, Dialog, Notice, EmptyState, Popover, Tooltip, CheckoutStepper, (CheckoutStep), CardPaymentForm, AccountPages, OrderRow |

You review Storybook after each batch.

## Testing
Each batch runs type check, lint, format check, unit and interaction tests, automated accessibility checks, a Storybook build, and screenshot comparison at 360 and 1280 px widths. Results and skipped tests are reported. Real devices and screen readers are not covered.

## Deployment
None. Storybook runs locally with `npm run storybook`. Publishing it or the package needs a separate approval.

## Gaps between design and code
- No size chart, prices, product photos or delivery services: placeholders stay.
- Card payment and account pages are presentational only, with no payment or sign-in logic.
- There are no motion tokens: transitions use a proposed 150 ms ease-out.
- Space Grotesk has no hryvnia sign: prices read UAH.
- **Logo:** the repository is public and the logo file has been kept out of it. Unless you say otherwise, the `Logo` component takes the file as a prop and ships a text placeholder.

## What approval covers
Stack, location, architecture, the 65-component scope in five batches, testing, and no deployment.
