# NCCF handoff package: notes for Natrx

This folder builds the standalone copy of the shoreline data page that the North Carolina Coastal Federation hosts on its own website. It is for whoever maintains this repo. It does not go in the package.

## Make the package

```
node scripts/nccf-handoff/build.mjs --out <dir>
```

That writes `<dir>/nccf-shoreline-data-page/` and `<dir>/nccf-shoreline-data-page.zip`. Only those two are replaced. Nothing else in `<dir>` is touched. It needs Node 22 and the system's `zip` and `unzip`, and no installs.

## What each file does

- `build.mjs`: the one command. Makes the page stand alone, runs every check, writes the folder and the zip, unpacks the zip to prove it matches, and prints each file with its size.
- `settings.mjs`: the second pass over the page. Gathers the key, links, colors and fonts into the CONFIG and THEME blocks at the top of `index.html`.
- `checks.mjs`: stops the build if the client README quotes text the page does not have, or if any file holds a dash, a key, or the old key's account name.
- `readme/README.md`: the client's setup guide. Edit this one by hand.
- `readme/README.html`: the same guide for a browser or printer. Never edit it. Run `node scripts/nccf-handoff/readme/build-readme.mjs` after changing the Markdown.
- `readme/build-readme.mjs`: makes the HTML from the Markdown and checks both carry the same words.
- `assets/`: two logos the package takes from here in place of `public/images/nccf-data/`. The copies in `public/` carry embedded content credentials (C2PA) that should not ship to the client, and the build stops if any package file carries them.
  - `natrx-white.svg`: copied byte for byte from the Natrx brand assets folder, `Logo with Tagline/SVG/Natrx White.svg`.
  - `acc-logo.png`: the Atlantic Conservation Coalition logo from files.nc.gov (DNCR), cropped to the artwork with no other change.

## Two rules

- The source page is `docs/nccf/reference/data-page.html`, the file the live site serves. This script reads it and never edits it. If the source changes, a step's match count fails and the build names the step.
- No Mapbox key is ever written to the package. It ships with a placeholder, and the Federation adds its own key.
