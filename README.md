[![Statistics Indonesia](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/onlybountyy-hub/best-national-statistics-site-20261126/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/onlybountyy-hub/best-national-statistics-site-20261126/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Statistics Indonesia — National Statistical Overview 2026

A national statistics site for Indonesia, built from BPS — Statistics Indonesia figures. Thirteen pages: an overview dashboard plus population, economy, labour, poverty, trade, regions, education, health, energy, environment, tourism and a methodology page. Every figure names its source and year; every chart states a finding in its title and shows a multi-year trend, not a snapshot.

## What is inside

- `app/` — the site as static files, no build step. Open `app/index.html` in a browser.
  - `index.html` and 12 section pages, one shared navigation on every page.
  - `data.js` — the data layer: every indicator as `{value, year, unit, source}`.
  - `charts.js` — synchronous inline-SVG chart renderers (line, bar, donut, pyramid, choropleth). No fetch, no network.
  - `nav.js` — the shared navigation and footer, rendered during page parse.
  - `style.css` — one palette, one card style, system fonts only. Works at 375px with no horizontal overflow.
- `screenshots/` — real renders of the site in a browser (desktop 1280px and one phone view).
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored `buildDossier`.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## Figures

Headline figures (all BPS — Statistics Indonesia unless noted): population 283.5 million (2024); GDP growth 5.11% (2025); GDP $1,396 billion (2024); poverty 8.07% (March 2026); unemployment 4.76% (February 2025); HDI 75.90 (2025); inflation 3.28% year on year (September 2026); foreign visitors 13.90 million (2024); electrification 99.83% (2024). See `app/about.html` for the full source list and the checking rules.

## Run it

Serve `app/` with any static server and open `index.html`, or:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
