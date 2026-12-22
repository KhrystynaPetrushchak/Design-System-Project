# TSVIT design system

React components and Storybook for the TSVIT Lingerie design system. Version 0.1.0, private.

Status: all 5 batches built (tokens, icons, actions, inputs, navigation, product and content,
feedback, checkout and account). Waiting for the owner's final review; not published or deployed. Plan: `../STORYBOOK-PLAN.md`.

## Run

```bash
npm install
npm run storybook
```

## Use in an app

```tsx
import { Button } from '@tsvit/design-system';
import '@tsvit/design-system/styles.css';
// Fonts are not bundled: install @fontsource/space-grotesk and @fontsource/inter
// and import the weights 300 to 700 (see src/styles/fonts.ts).

<Button variant="secondary" surface="wine">
  Add to basket
</Button>;
```

Set `lang="uk"` on the page or a section to switch the font to Inter.

## Tokens

`../tokens/*.tokens.json` (DTCG) is the source. `npm run tokens` writes `src/tokens/generated/`;
never edit those files. Components use `--tsvit-*` variables only, and `npm run lint` fails on a raw
value or an unknown token. Desktop values apply from 1024px (the Figma handoff breakpoint).

## Checks

`npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test` (story interaction and
axe checks in Chromium), `npm run build`, `npm run build-storybook`.

## Contributing

One folder per component with the component, its CSS module, stories and `index.ts`. Export it from
`src/index.ts`. Visual changes start in Figma. Bump the version and note the change below.

## Differences from the plan

- Interaction tests are Storybook play functions; there are no separate `.test.tsx` files.
- Playwright is 1.63.0, to match the browser available in the build environment.

## Known limits

- `CardPaymentForm` is a layout only: it does not validate, store or send card data. For real
  payments use the payment provider's hosted fields, so card numbers never touch the shop.
- The size guide has no measurements yet, and there is no authentication logic in `AccountPages`.
- `Popover` and `Tooltip` have no arrow and do not reposition themselves near screen edges.
- `OrderSteps` is 164 tall at 1280, Figma draws 156: the code uses the larger desktop heading sizes.
- `ImageGallery` has no zoom. Product photos are not in the repository, so stories show placeholders.
- Pagination with many pages wraps to a second line on a 360 screen (Figma draws it 364 wide). The
  48px targets are kept.
- The logo file is not in this public repository. Pass it to `Logo`, `Header` and `Footer`; without it
  the name is set in text.
- The Figma calendar is 370 wide and does not fit a 360 screen. In code the day cells shrink to about
  40px there, under the 44px touch target. This needs a design decision.
- Real phone and screen reader tests have not been run; see `../DEVICE-TESTING.md`.
- Sizes of the inputs were measured against Figma. Colours and type use the same tokens but were not
  measured state by state.
- Not tested on real devices or with screen readers. Automated checks are not a conformance claim.
- Screenshot comparison with Figma was done by eye, not pixel by pixel.
- Hover and pressed styles have no static stories.

## Changelog

- 0.4.0: feedback, checkout and account.
- 0.3.0: product and content.
- 0.2.0: navigation.
- 0.1.0: tokens, icons, Button, IconButton, TextLink, and the inputs.
