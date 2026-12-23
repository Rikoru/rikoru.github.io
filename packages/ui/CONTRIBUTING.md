# Contributing to `@portfolio/ui`

`Stack` and `Text` are the reference components. Copy their shape when you
add a new one.

## File layout

```
src/
  Button.tsx          component + its cva recipe + exported types
  Button.module.css   one class per variant value, tokens only
  Button.test.tsx     behaviour + accessibility tests
  index.ts            add the component, its recipe and its types here
```

## Styling

- Use CSS Modules and **token variables only** (`var(--space-3)`,
  `var(--color-accent)`). No raw colours, sizes or font stacks. If a value is
  missing, add a token in `packages/tokens/src/tokens.ts` first.
- One class per variant value (`.sizeSm`, `.toneMuted`). Keep selectors flat;
  avoid styling children from the parent except for layout resets.
- Interactive components need a visible `:focus-visible` style
  (`outline: 3px solid var(--color-focus)`), and their motion should respect
  `prefers-reduced-motion`.

## Variants with cva

Map props to module classes with `cva`, and export both the recipe and its
props type so others can reuse it (for example, a link styled as a button):

```tsx
export const buttonVariants = cva(styles.button, {
  variants: {
    variant: { primary: styles.primary, secondary: styles.secondary },
    size: { sm: styles.sm, md: styles.md },
  },
  defaultVariants: { variant: "primary", size: "md" },
});
export type ButtonVariants = VariantProps<typeof buttonVariants>;
```

- Name variants for **intent** (`variant`, `tone`, `size`), not appearance
  (`pink`, `big`).
- Boolean variants use `{ true: styles.x, false: undefined }`.
- Use `compoundVariants` for combinations instead of logic in the component.

## Props and API

- **Polymorphic `as`** only where the element really varies (layout, text,
  links). Type it with `PolymorphicProps<E, Variants>` and default the generic
  to the usual element. Components with one correct element (Button) render
  that element and take its native props instead.
- **`ref` is a prop** in React 19, so there's no `forwardRef`. Let it flow
  through `...rest`.
- **`className` merges last**: `cx(recipe({ … }), className)`.
- Spread `...rest` onto the root element so `aria-*`, `data-*` and event
  handlers work.
- Prefer native elements and attributes over ARIA (`<button disabled>`, not
  `<div role="button">`).
- Document the component with a one-line JSDoc summary and an `@example`.

## Tests

Every component ships with a `*.test.tsx` that covers:

1. The default render (element and default variant classes)
2. Each variant mapping to its class
3. `as` (if polymorphic) and native props passing through
4. `className` merging and `ref` forwarding
5. Behaviour: keyboard and pointer interaction, disabled and loading states
6. `await expect(container).toHaveNoAxeViolations()`

Query by role and accessible name (`getByRole("button", { name: "Save" })`)
before falling back to text or test ids. Tests see readable class names
(`styles.sizeSm` → `sizeSm`).

## Before opening a PR

```sh
pnpm --filter @portfolio/ui test
pnpm lint && pnpm typecheck
pnpm build && pnpm a11y   # contrast and page-level checks in a real browser
```
