# NCCF data page: design review screenshots

Taken on 30 November 2026 from a local production build of `docs/nccf/reference/data-page.html` as committed with this folder, beside `reference.html` from the `_data-page-handoff` folder.
All shots are full page, Chromium, viewport 800 tall, scale 1, at 375, 768, 1024, 1280 and 1920 wide. Google Fonts files were recorded once and replayed.
The build's map height depends on the window height, so each build shot holds the map at the height it has in a real 800 tall window.

- `build-<width>.png`: the build. `reference-<width>.png`: the reference.
- `side-by-side-<width>.png`: reference on the left, build on the right, labelled.
- `diff-<width>.png`: the build dimmed, with every pixel that differs from the reference in magenta.

The build was first matched to the reference pixel for pixel. A design polish round then improved on it deliberately, so the diff images now show intended differences across most of the page. Page heights differ too.

What differs from the reference, on purpose:
- No orphaned words: wrapping controls and non-breaking spaces throughout. Place and organisation names kept whole.
- Section headings scale between 40 and 52px.
- Title block aligned to the top, with both logos on one row and the credit beneath. Title buttons full width on narrow phones.
- Stats three across from 720px, with every label in two lines at every width. Body line lengths capped.
- Field table in two columns on tablets and from 1288px, stacked on phones and between 901 and 1287px, with names and descriptions on one baseline.
- The "How to use" rules aligned across its two columns.
- The four download row buttons are one size.
- Two-column download rows on tablets. A true italic in the citation. Hover states.
- Fact labels at 11.5px. The phone nav fades on both edges while more links wait beyond them, with a small arrow cue beside it when links are hidden.
- Nav jumps land 48px under the header. The map lands under the header with its controls visible.
- The map is as tall as the window minus the header, so the map and its legend fit under the header after the jump.
- Map controls form one block on phones. The legend keeps its natural width. Both sit on the content column's edges at every width.
- A custom arrow on the map's area menu.
- From earlier rounds: the CSV size reads `9.8 MB`, the report PDF button is a disabled "Coming soon", and the "final report" link stays on one line.
