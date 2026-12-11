# Odinn W. McLoughlin, portfolio

Static single-page portfolio, live at <https://odinn-alt.github.io/>. No build
step, no framework, no trackers. Rebuilt September 2026 to reflect the NEXgistics
work from June onward and CBLEsim.

The site is unlisted: `index.html` carries a `noindex` robots tag, so it is
reachable by direct link but not meant to appear in search results.

## Layout

```
index.html      page structure and all copy
styles.css      all styling (IBM Plex Sans/Mono from Google Fonts)
main.js         mobile menu and current-section nav highlight
assets/         portrait, thesis PDF, gallery media (see assets/README.md)
.nojekyll       tells GitHub Pages to serve files as-is
```

## Documentation

The project wiki is in [`docs/wiki/`](docs/wiki/README.md): overview, history, architecture,
decisions, runbook and metrics.

## Run locally

Open `index.html` directly in a browser, or serve it:

```
py -m http.server 8123
```

## Editing rules

- No em dashes anywhere in the copy.
- No client names, pricing, staff details, hostnames, or internal identifiers.
- Campaign numbers stay generalized; infrastructure numbers may be exact.
- Keep each case entry skimmable: two short paragraphs plus a stack list.

## Deployment

GitHub Pages serves the `main` branch of `odinn-alt/odinn-alt.github.io`.
Push to `main` and the site updates within a minute or two.

## License

The site's code is [MIT](LICENSE). The content is not: the written copy, the portrait photo, the
thesis PDF and the other files in `assets/` are (c) 2026 Odinn W. McLoughlin, all rights reserved.
