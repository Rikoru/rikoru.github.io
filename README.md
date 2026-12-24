# rikoru.github.io

Personal portfolio and React design system showcase, built with Next.js as a
static export and deployed to GitHub Pages.

## Layout

| Path              | What it is                                      |
| ----------------- | ----------------------------------------------- |
| `apps/site`       | Next.js App Router site (`output: "export"`)    |
| `packages/tokens` | Design tokens, exposed as CSS custom properties |
| `packages/ui`     | React components styled with CSS Modules        |

## Develop

Requires Node 22 and pnpm (`corepack enable`).

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm storybook    # http://localhost:6006
pnpm build        # static export to apps/site/out, Storybook in out/storybook
pnpm lint
pnpm typecheck
pnpm test         # unit tests in every package
pnpm a11y         # axe checks on the built pages, light and dark
pnpm format
```

### Design tokens

Tokens live in `packages/tokens/src/tokens.ts`. After editing them, run
`pnpm --filter @portfolio/tokens build` to regenerate `tokens.css`; the
tokens test fails if the two are out of sync. Themes follow the OS setting,
and `data-theme="light"` or `data-theme="dark"` on any element forces one.

### Component tests

`packages/ui` uses Vitest, React Testing Library and axe-core in jsdom.
Run `pnpm --filter @portfolio/ui test:watch` while working. Each component
test should cover behaviour and end with
`await expect(container).toHaveNoAxeViolations()`. Colour contrast is
checked separately in a real browser by `pnpm a11y`.

### Storybook

Storybook lives in `packages/ui` and shows every state of every component,
plus the tokens, with a toolbar to switch light and dark. Stories sit next to
their component as `*.stories.tsx`. `pnpm build` builds it into
`apps/site/out/storybook`, so it is published at
[mirela.ca/storybook/](https://mirela.ca/storybook/). Its autodocs are off:
the component docs will live on the site.

### Git hooks

`pnpm install` sets up hooks with simple-git-hooks:

- **pre-commit** formats staged files with Prettier (lint-staged)
- **pre-push** runs `pnpm format:check` and blocks the push if anything is unformatted

Skip once with `SKIP_SIMPLE_GIT_HOOKS=1 git push`. If you pull a change to the hook config, run `pnpm exec simple-git-hooks` to reinstall.

## Deploy

`.github/workflows/deploy.yml` builds on every pull request and push. The deploy
job publishes `apps/site/out` to GitHub Pages on every push to `main`, and can
also be run manually. The custom domain (`mirela.ca`) is set in the repo's
Pages settings, not in a `CNAME` file.

## License

MIT
