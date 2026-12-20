# azkiff23

Azki Fauzan Firdaus's personal site. Astro 7, with Svelte 5 for the interactive parts. Static output, live at https://fauzanazkiw.github.io/portfolio/.

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static site in dist/
```

## Where things live

- `src/data/site.ts`: profile, links, "before you hire me" answers, experience, education and certifications. Every fact comes from the CV in `public/resume.pdf`.
- `src/content/work/*.md`: one case study per project. Frontmatter schema is in `src/content.config.ts`.
- `src/styles/global.css`: colour, type and spacing tokens, for light and dark.
- `src/lib/sound.ts`: synthesised sound effects. Add `data-sound="tap"` to any clickable element.
- `src/components/`: Astro components for static parts, Svelte for interactive ones (intro, cursor, nav island, smooth scroll, ⌘K palette, question chips, the on-call and heist games, the backlog). Pixel art is drawn on canvas in `Skyline.astro`, `Pixel.astro` and `FooterArt.astro`.
- `public/resume.pdf`: Azki Fauzan Firdaus's CV. Replace it when the CV changes.
- `src/assets/portrait*.png`: the pixel portrait, made by `docs/pixel-mk.py` (see `docs/portrait.md`).
- `docs/inspiration.md`: what was taken from which reference site. `docs/build-spec.md`: rules for writing components.

## Deploying

The site is deployed to GitHub Pages from the `portfolio` repository at https://fauzanazkiw.github.io/portfolio/. `.github/workflows/deploy.yml` builds `dist/` and publishes it with GitHub Actions on every push to `main`, once a day (so the contribution graph stays fresh), and on demand from the Actions tab.

Once per repository: open Settings → Pages and set **Source** to **GitHub Actions**. After that, push to `main` and the workflow builds and deploys in about a minute.

To build and preview locally:

```sh
pnpm build
pnpm preview   # http://localhost:4321/portfolio/
```

`astro.config.mjs` sets `site` and `base: '/portfolio'`. `src/lib/base.ts` prefixes every root-absolute link with that base, so if the repository (or custom domain) changes, update `base` in `astro.config.mjs`, `base`/`SITE` in `src/lib/base.ts`, and the sitemap URL in `public/robots.txt`.
