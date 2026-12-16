# rikoru.github.io

Personal portfolio and React design system showcase, built with Next.js as a
static export and deployed to GitHub Pages.

## Layout

| Path              | What it is                                      |
| ----------------- | ----------------------------------------------- |
| `apps/site`       | Next.js App Router site (`output: "export"`)    |
| `packages/tokens` | Design tokens, exposed as CSS custom properties |
| `packages/ui`     | React components styled with CSS Modules        |

The legacy HTML site (`index.html`, `src/`, `style.css`, `makefile`)
still lives at the repo root and is served by Pages until the switch to the
Actions deploy.

## Develop

Requires Node 22 and pnpm (`corepack enable`).

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static export to apps/site/out
pnpm lint
pnpm typecheck
pnpm a11y         # axe checks on the built pages, light and dark
pnpm format
```

### Git hooks

`pnpm install` sets up hooks with simple-git-hooks:

- **pre-commit** formats staged files with Prettier (lint-staged)
- **pre-push** runs `pnpm format:check` and blocks the push if anything is unformatted

Skip once with `SKIP_SIMPLE_GIT_HOOKS=1 git push`. If you pull a change to the hook config, run `pnpm exec simple-git-hooks` to reinstall.

## Deploy

`.github/workflows/deploy.yml` builds on every pull request and push. The deploy
job publishes `apps/site/out` to GitHub Pages and currently runs only when
triggered manually, until the Pages source is set to GitHub Actions.

## License

MIT
