# Storybook Architecture Reference

## General principles

- Follow the approved repository's framework, language, package manager, and conventions.
- Keep components independently reusable and publicly exported.
- Separate component implementation, stories, tokens, tests, and documentation where appropriate.
- Avoid introducing unnecessary dependencies.
- Keep generated token outputs distinguishable from hand-authored source files.
- Document version compatibility and setup.

## Suggested conceptual structure

Adapt to the actual stack; this is not a mandatory filesystem layout:

```text
src/
  components/
    Button/
      Button.tsx
      Button.stories.tsx
      Button.test.tsx
      index.ts
  tokens/
    generated/
  styles/
  index.ts
.storybook/
  main.*
  preview.*
docs/
  installation.md
  theming.md
  contributing.md
```

Do not copy this structure blindly if the repository has established conventions.
