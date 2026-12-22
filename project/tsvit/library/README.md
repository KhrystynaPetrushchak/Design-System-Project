# TSVIT design system

React components and Storybook for the TSVIT Lingerie design system. Version 0.1.0, private.

Status: batch 1 of 5 (tokens, icons, Button, IconButton, TextLink). Plan: `../STORYBOOK-PLAN.md`.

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

- Not tested on real devices or with screen readers. Automated checks are not a conformance claim.
- Screenshot comparison with Figma was done by eye, not pixel by pixel.
- Hover and pressed styles have no static stories.

## Changelog

- 0.1.0: tokens, icons, Button, IconButton, TextLink.
