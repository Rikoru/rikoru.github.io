# Contributing to `@portfolio/ui`

`Stack` and `Text` are the reference components. Copy their shape when you
add a new one.

## File layout

```
src/
  Button.tsx          component + its cva recipe + exported types
  Button.module.css   one class per variant value, tokens only
  Button.test.tsx     behaviour + accessibility tests
  Button.stories.tsx  one story per state, for Storybook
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

## Motion

Motion follows one reduced-motion policy, and `src/motion-policy.test.ts`
fails on any `*.module.css` that breaks it, with the file and line:

- Durations and easings come from tokens (`var(--duration-fast)`,
  `var(--easing-enter)`), never raw `ms` or `cubic-bezier()` values. See
  `/docs/tokens/` for what each one is for.
- Transitions that only change colour, opacity, underline, outline or
  shadow are fine for everyone.
- Anything that moves (transform, size, position, `all`, keyframe
  animations) goes inside `@media (prefers-reduced-motion: no-preference)`,
  so readers who asked for less motion get the end state straight away.
- Never set a duration to 0 for reduced motion: a 0ms transition skips
  `transitionend`, which breaks code that waits for it.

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

## Stories

Every component ships with a `*.stories.tsx` (CSF 3, `satisfies Meta<typeof X>`):

1. A `Default` story driven by controls
2. One story per variant group that renders every value side by side
3. One story per interactive state that matters (focus, hover, disabled,
   loading); use a `play` function from `storybook/test` to reach it
4. A story for each semantic use of `as` worth showing

The a11y addon fails a story with violations, so check its panel while you
work. Stories are the examples the docs and screenshot tests will reuse, so
keep them free of mock data that only makes sense in Storybook.

A new story needs a baseline: run `pnpm visual:update` and commit the new
PNGs. If a state needs a pointer or keyboard to reach it, add it to
`interactions` or `hovers` in `visual/stories.spec.ts`.

## Docs

Every component gets a page at `apps/site/app/docs/<name>/page.mdx`. Copy
`text/page.mdx`: a one-paragraph summary, the import, an `<Example>` per
story worth showing, **Usage** with Do and Don't lists, **Accessibility**,
and `<PropsTable>`. Then:

- add it to `docsPages` in `apps/site/content/docs.ts` (and remove the
  component from `docsPending`)
- import its stories in `apps/site/components/docs/registry.ts`, for the
  Markdown copy and `llms.txt`
- add `alternates.types` for the Markdown copy in the page's `metadata`
- add the page to the sitemap and the a11y page list

`pnpm test` runs the docs check, which lists anything still missing.

After changing a component's props or JSDoc, run
`pnpm --filter @portfolio/ui docgen` and commit `src/docgen.json`.

## Before opening a PR

```sh
pnpm --filter @portfolio/ui test
pnpm storybook            # check every story and the a11y panel
pnpm visual               # screenshots + axe per story (Docker)
pnpm lint && pnpm typecheck
pnpm build && pnpm a11y   # contrast and page-level checks in a real browser
```
