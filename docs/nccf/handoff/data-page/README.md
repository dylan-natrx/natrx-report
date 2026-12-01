# NCCF data page: final design review screenshots

Taken on 30 November 2026 from a local production build of `docs/nccf/reference/data-page.html` as committed with this folder (`next start`, opened at `/data?tenant=nccf`), beside the approved `reference.html` in the `_data-page-handoff` folder.
All shots are full page, Chromium, viewport 800 tall, scale 1, with one recorded set of Google Fonts files replayed for both pages.

- `build-375.png`, `build-768.png`, `build-1280.png`, `build-1920.png`: the build at each width.
- `reference-375.png` to `reference-1920.png`: the approved reference at the same widths.
- `side-by-side-375.png` to `side-by-side-1920.png`: reference on the left, build on the right, labelled.
- `diff-375.png` to `diff-1920.png`: the build dimmed, with every pixel that differs from the reference in magenta.

Approved differences. Items 1, 2 and 4 are the only things the diffs show at these four widths:
1. Downloads: the CSV row shows `9.8 MB` where the reference shows `[FILE SIZE]`, and the Report PDF button is a disabled "Coming soon" control.
2. Under 900px, the heading "How to use this data" is rebalanced so "data" does not sit alone on the last line (seen at 375).
3. The "final report" link in "How to use this data" is kept on one line, which moves a line break at some tablet widths. It does not show at these four widths.
4. At 1280, the text inside the map's zoom-to-area select sits 1px lower than in the reference.
5. Focus styles, the "Copied" state and the working full screen map do not show at rest.
