# Nello

Prototype for a pupil-facing website: a pupil picks an AI, describes a school
project in a form, and Nello shows which **kerndoelen** (SLO curriculum-fo,
"Wettelijk Curriculum FO") the project covers. Everything runs locally in the
browser — no accounts, no server-side storage; results are kept in
`localStorage`. The SLO curriculum data is used read-only.

The site is a single static page (no build step): `index.html` + `app.js` +
`matching.mjs`, styled with the vendored muze-nl/The DS stylesheets in
`assets/`, with the curriculum-fo kerndoelen bundled as `data/kerndoelen.json`.

## Requirements

- Node.js >= 22 and npm (only needed for install/test scripts; the site itself
  is plain static files)
- Python 3 (only for the `npm run serve` convenience script; any static file
  server works)
- A browser

No Docker, no database server, no API keys are needed to run the website.

## Install

```sh
cd Nello          # this repository
npm ci            # installs the single dependency (@muze-nl/jsontag, used by scripts/)
```

## Run the website

```sh
npm run serve     # = python3 -m http.server 8000
```

Open http://localhost:8000 — pick an AI (stub), optionally load an example
project description (pond or volcano), choose niveau(s), press
"Vind passende kerndoelen", confirm the matches, and check that the result is
still there after a reload (localStorage).

## Test

```sh
npm test          # node tests/web-matching.test.mjs — matcher checks over the bundled data
```

## VS Code workspaces

Open both repositories as one multi-root workspace so the site and the
curriculum data project sit side by side:

1. In VS Code: **File → Add Folder to Workspace…** → add this `Nello` folder.
2. **File → Add Folder to Workspace…** → add `curriculum-restapi-dev`
   (the SLO curriculum-store project, e.g.
   `../curriculum-restapi-dev` relative to this repo — needed only to
   *regenerate* the bundled data, see below).
3. **File → Save Workspace As…** → e.g. `nello.code-workspace` (keep it
   outside the repo or gitignore it).

Optionally also add `spiral-developer` (the methodology checkout used for
`.spiral/` validation). Only the `Nello` folder is required to run
`npm run serve`.

## Regenerating the bundled curriculum data (optional)

`data/kerndoelen.json` is committed, so this is only needed when the SLO data
changes. With `curriculum-restapi-dev` checked out next to this repo:

```sh
CURRICULUM_DATA=../curriculum-restapi-dev/curriculum-store/data/curriculum.jsontag \
  node scripts/search-kerndoelen.mjs --layer fo dump --out data/kerndoelen.json
```

This reads the exported JSONTag **read-only** and writes the curriculum-fo
kerndoelen (FoKernzin layer, 171 entities) used by the website.
`--layer flat` (default) searches the flat `Kerndoel` list used by the
original probe instead.

## Development process

Development follows the Spiral Developer methodology recorded in `.spiral/`
(see `.spiral/project-context.md`): one cycle per branch
(`spiral/CYC-…`), artifacts under `.spiral/`, pre-merge validation with the
`spiral` CLI from the `spiral-developer` checkout. Current cycle:
`spiral/CYC-20261210-P9JHG-10-website-skeleton`.
