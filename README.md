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
pnpm lighthouse   # Lighthouse budget on the built pages
pnpm visual       # screenshot + axe tests over every story (needs Docker)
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

### Component docs

Docs pages live at `/docs/` in the site, written in MDX
(`apps/site/app/docs/<name>/page.mdx`). Each page renders the component's
stories with `<Example stories={stories} name="Sizes" />`, so examples come
from the same stories the visual tests screenshot. The JSX under each
example is generated from the rendered story.

`<PropsTable of="Text" />` reads `packages/ui/src/docgen.json`, which
`pnpm --filter @portfolio/ui docgen` generates from the component types.
A ui test fails if it is out of date, like the tokens CSS.

Every docs page also has a Markdown copy at `/docs/<name>/index.md`, and
[`/llms.txt`](https://mirela.ca/llms.txt) indexes them for language models
([llmstxt.org](https://llmstxt.org/)). Both are generated at build time
from the same MDX: `<Example>` becomes a code block and `<PropsTable>` a
Markdown table. `pnpm test` runs a docs check that fails when a component
exported from `@portfolio/ui` has no story, page or nav entry, unless it's
listed in `docsPending` in `apps/site/content/docs.ts`.

### Visual tests

`packages/ui/visual` screenshots every Storybook story in light and dark,
and runs axe on it with colour contrast on. Interactive states (focus,
hover) are reached in the test before the screenshot.

Screenshots only match when they come from the same browser and fonts, so
the tests always run in the pinned Playwright Docker image, locally and in
CI. Baselines live in `packages/ui/visual/__screenshots__`.

- `pnpm visual` compares against the baselines. A failed run leaves the
  expected, actual and diff images in `packages/ui/visual/test-results`.
- `pnpm visual:update` rewrites the baselines after an intended change.
  Review the changed PNGs in the PR diff before you commit them.
- No Docker? Run the **Build and deploy** workflow by hand on your branch
  with **update_baselines** ticked, then download the `visual-baselines`
  artifact into `packages/ui/visual/__screenshots__`.

On a PR, a failed visual job uploads a `visual-report` artifact with the
HTML report and the diffs. Deploys wait for the visual job to pass.

### Lighthouse budget

`pnpm lighthouse` runs [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
three times on every page in `apps/site/content/pages.ts` and checks the
median run against the budget in `apps/site/scripts/lighthouse.mjs`:

| Check                              | Fails the build at |
| ---------------------------------- | ------------------ |
| Accessibility, SEO, best practices | below 100          |
| Performance                        | below 90           |
| Largest Contentful Paint           | over 2.5s          |
| Cumulative Layout Shift            | over 0.1           |
| Script transferred                 | over 170 KB        |
| Total transferred                  | over 250 KB        |

Total Blocking Time over 200ms is a warning only, because it varies most
between runs. This is a lab budget with Lighthouse's simulated mobile
throttling, not real-user data. CI runs it after `pnpm a11y` and keeps the
HTML reports as the `lighthouse-reports` artifact; nothing is uploaded to
Lighthouse's public storage. To change a threshold, edit `assertions` in
the script and say why in the PR.

The sitemap, `pnpm a11y` and Lighthouse all read the page list in
`content/pages.ts`, so a new page is covered by all three.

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
