# NCCF data page: design review screenshots

Taken on 30 November 2026 from a local production build of `docs/nccf/reference/data-page.html` as committed with this folder, beside `reference.html` from the `_data-page-handoff` folder.
All shots are full page, Chromium, viewport 800 tall, scale 1, at 375, 768, 1024, 1280 and 1920 wide. Google Fonts files were recorded once and replayed.

- `build-<width>.png`: the build. `reference-<width>.png`: the reference.
- `side-by-side-<width>.png`: reference on the left, build on the right, labelled.
- `diff-<width>.png`: the build dimmed, with every pixel that differs from the reference in magenta.

The build was first matched to the reference pixel for pixel. A design polish round then improved on it deliberately, so the diff images now show intended differences across most of the page. Page heights differ too.

What differs from the reference, on purpose:
- No orphaned words: wrapping controls and non-breaking spaces throughout.
- Title block aligned to the top, with both logos on one row and the credit beneath.
- Stats three across from 720px. Body line lengths capped.
- Field table stacked up to 1100px, with names and descriptions on one baseline.
- Two-column download rows on tablets. A true italic in the citation. Hover states.
- Fact labels at 11.5px. A fade on the phone nav while more links wait to the right.
- Nav jumps land 48px under the header. The map lands under the header with its controls visible.
- Map controls form one block on phones. The legend keeps its natural width.
- From earlier rounds: the CSV size reads `9.8 MB`, the report PDF button is a disabled "Coming soon", and the "final report" link stays on one line.
