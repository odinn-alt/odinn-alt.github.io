# Portfolio — map

Odinn's static one-page portfolio, served by GitHub Pages from `main` of
`odinn-alt/odinn-alt.github.io`. No build step, no framework, no trackers. Unlisted: `index.html`
carries a `noindex` robots tag.

**Everything in this repo is public once pushed, including this file.** Write nothing here or in
the site that should not be public.

## Layout

| Path | What |
|---|---|
| `index.html` | page structure and all copy |
| `LICENSE` | MIT for the site code only; the copy, photo and thesis are all rights reserved (README) |
| `.github/workflows/gitleaks.yml` | Secret scan of the full history on every push and pull request; false positives go in `.gitleaksignore` |
| `styles.css` | all styling (IBM Plex Sans / Mono) |
| `main.js` | mobile menu, current-section nav highlight |
| `assets/` | portrait, thesis PDF, gallery media (`assets/README.md` lists them) |
| `.nojekyll` | tells GitHub Pages to serve files as-is |

## Run it

Open `index.html` directly, or `py -m http.server 8123` in this folder.

## Rules

- No em dashes anywhere in the copy.
- No client names, pricing, staff details, hostnames or internal identifiers.
- Campaign numbers stay generalized; infrastructure numbers may be exact.
- Each case entry: two short paragraphs plus a stack list.
- Keep the `noindex` tag unless Odinn says to list the site.
- **A push publishes the site.** Commit and push only when Odinn asks.

Details and deployment notes: `README.md`.
