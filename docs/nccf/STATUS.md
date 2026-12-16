# NCCF: Status

**Last updated 2026-09-22, end of session 11 (the Nick negation, the two-pass paragraph, Jacob's
hedges restored, the dead scaffold and components deleted, the first pass's imagery unnamed, the
2,500 and quote-tidying decisions closed, source files annotated, Jacob's review packet, the Natrx Assess entry rewritten).**

**The open list that matters is the one at the bottom of this file, under session 11.** Earlier sections carry their own open lists, frozen as they stood on the day they were written. Several of them still name work that is now finished, which is how a recent session opened by re-reporting a job already done. Read them as history, not as a worklist.

Read this first. It says where the page actually is and what is stale.

---

## Tooling gotchas

Standing notes, kept current. Each one cost a session something.

- **Plaud recording IDs need the `of_` prefix.** `transcript.md` gives the June 17 recording as
  `4cbeb1e4408fc2b8d4a2977e36b931be`, and that form returns 404. The working ID is
  `of_4cbeb1e4408fc2b8d4a2977e36b931be`. Same for every recording: the Jacob interview is
  `of_19aae093faaec5ae25eaceed1f38346d`, the July 22 Nick interview
  `of_c990839fa1dd8218bfeebaabf0f7c524`. A 404 on a Plaud ID means a missing prefix before it
  means a missing recording. `list_files` with a date window returns the real IDs.
- **For quotes, go to the recording, not the notes.** `INTERVIEW-JACOB-2026-08-17.md` and
  `SYNTHESIS-2026-07-22.md` are summaries. The first had already dropped a hedge from a quote the
  page used; the second is where a paraphrase was promoted into a fake Nick quote.
- **The route reads the fragment once at module load.** After any fragment edit, restart the dev
  server. A plain `pkill` has failed to take at least once and served a stale page; use
  `pkill -9 -f "next dev"`, confirm no `next` process remains, then start it again.
- **The Playwright browser path is per machine.** On darwin it is the npx-cached Playwright with
  `chromium_headless_shell` under `~/Library/Caches/ms-playwright`. Never hardcode a browser path in
  a brief. See session 8.
- **Insync holds git's lock files.** If `index.lock` or `HEAD.lock` cannot be created, move it aside
  and retry, then delete the stale file.
- **The Vercel API token in the CLI's `auth.json` expires.** Reading it directly to query deployments
  can return `{"invalidToken":true}`, and a naive poll then reports a SHA mismatch that is really an
  auth failure. Run any `vercel` CLI command first, such as `vercel whoami`, which refreshes the
  file, then read the token. `vercel inspect` does not print the commit SHA; the API does, at
  `meta.githubCommitSha`.

---

## Files of record

| File | Status |
|---|---|
| `reference/vanishing-edge-draft2.html` | **Current.** The design and structure of record. Seven beats, real photography, the three-step interactive. Edited throughout 2026-08-28; the sha and byte count in earlier notes are superseded. |
| `reference/vanishing-edge-reference.html` | Superseded. The six-beat build. |
| `../../nccf-packet-amendment-03.md` | **Void.** Written against the six-beat build. Do not run Phase 7 from it. |
| `NCCF-copy-deck-draft-3.docx` (in `NCCF x Natrx/`) | Transcribed from the build. Marks on it apply directly. Predates the 2026-08-28 copy changes below. |

**The filename still says `vanishing-edge`. The page no longer does.** "The Vanishing Edge" was scrubbed 2026-08-28 as a copywritten title. The file keeps the name because `src/app/projects/nccf/route.ts` reads that literal path and because the name is how three sessions of notes refer to it. Renaming it is a Claude Code task, not an edit.

---

## Claude Code: what is actually merged

Earlier versions of this file said Phase 6 was unmerged and listed three pieces of work. **All of it is on `main`.** Corrected 2026-08-28 against the git log:

| Commit | What |
|---|---|
| `f12758b` | Phase 6: NCCF shell, tokens and chrome |
| `ad4e84e` | Amendment 04a: contain the login title; gated `/preview` |
| `0d89b2e` | Amendment 04a: login title takes the card scale |
| `ad0dd7c` | Amendment 04b: serve draft 2 at the tenant root; `/preview` retired |

**Outstanding:** the full port into the Next platform, which is amendment 04 and has not been written. Plus the two packets below.

**Phase 7 remains void.**

---

## The deployed site is behind the file

`nccf.natrx.report` serves whatever is committed. Everything from 2026-08-28 lives in the working tree only. Anyone reviewing the live site is looking at the 2026-08-27 build. Deploying the current reference file is packet work and is queued.

---

## Session 3 changes, 2026-08-28

All applied to `reference/vanishing-edge-draft2.html`. Editorial rationale is in `EDITORIAL.md` under the 2026-08-28 amendments; every number traces to `CLAIMS.md`.

### Register corrections that changed the page

**The cost framing came back.** `CLAIMS.md` had retired percent-of-program-spend, attributing the retirement to Nick. That was a register error: Nick proposed the framing himself on 2026-07-22 and his apples-to-oranges caveat belonged to a different claim. What was wrong was the number. The page now says the analysis came to about one percent of the grant.

**The grant is fully sourced.** $421,238,074 to the Atlantic Conservation Coalition, ~$30M to NCCF over five years, 595 acres. The award's 595 acres is the SOW's 600. Same program. **This closes the old open item asking Nick to confirm the grant funds this scope.**

**North Carolina has more than 12,000 miles of estuarine shoreline**, sourced to NC DEQ. The 2,900 is what this project measured. The interactive previously stated 2,900 as the state total, which was a factual error and is fixed.

**43.44% is the published concentration figure.**

**Navy Shell's county is decoupled from the page.** The peak retreat is no longer attributed to Dare in the body copy, the bar label or the interactive. Dare as worst county overall and Hyde second are confirmed and stay.

### Copy

Beat 1 loses "at one meter resolution" from the deck. Beat 2's "hard part" becomes "difficult part" so Brady's line in Beat 5 reads as a callback. Beat 3 loses the unsourced six-figures sentence. Beat 4 states the 90/10 split plainly instead of pointing at "that imbalance." Beat 5 gains the reason the work runs in two passes, gains actors in place of the passive run, loses the pixel arithmetic, and gains the survey-limit comparison and the cost percentage. Beat 7 loses "pre-scoping."

**Pixel arithmetic is retired.** The page states the movement it needed to catch and states that publicly available satellite imagery cannot see it. No invented units.

### The interactive

One vocabulary, **pass**, everywhere. Steps are *Pass 1 · Satellite imagery*, *Pass 2 · Aerial photography*, *The result · Where it's worst*. The headnote's restatement of the two-pass setup is cut; the step notes already do that work. Note 0 opens on the state's 12,000+ miles.

### Design

**The supergraphic fills its column by construction.** `.sg` is a container and `.sgnum` is `40cqw`, which is the measured width of "43.44%" solved against the column rather than guessed against the viewport. It cannot overrun again if the figure changes. The two 900px rules became container queries.

**The coast band draws north to south.** Per-point transition delay keyed to `cy` over 1.25s, points at `r=1.15` instead of `0.8`. Verified by sampling opacity mid-animation: at 750ms the northern trace is at 0.73 and the mid and southern points are still at 0. Reduced motion gets it fully drawn, no animation.

**The chapter rail no longer disappears beside the interactive.** The palette check tested vertical overlap only, so the dark `.labnote` panel on the right flipped the rail to near-white while it sat over paper. The test now requires horizontal overlap.

**ATLANTIC OCEAN is set in ink** on both maps. It was paper white on a 10% ink field, which is to say invisible.

---

## Still open

1. **The voice.** Better than it was. Beat 5 has actors now. Not finished.
2. **The headline.** Reopened and parked. *Everyone knows North Carolina's coast is eroding. But how much? And where?* is still in the file.
3. **The HTML page title.** "The Vanishing Edge" is gone. The replacement is a placeholder. The story is the approach, not the finding, and the title should say so.
4. **Navy Shell's county.** The only remaining question for Nick. The page no longer depends on it.
5. **Publishing the cost percentage effectively publishes the $350K contract value**, since the ratio times the public $30M reconstructs it. Dylan and Nick.
6. **The rail collides with the coast band's NORTH CAROLINA label.** Reviewed 2026-08-28 and deliberately not fixed.
7. **"The result · Where it's worst"** wraps to two lines in the control panel.
8. **Jacob's title and name spelling for print.** Jacob's NOAA sequestration citation.
9. **Getty video licence.** Three clips in `_assets`, none used.
10. **Audio version.** Discussed, not started.
11. **`INTERVIEW-JACOB-2026-08-17.md` still says the dataset "tops out near -15 ft/yr."** `CLAIMS.md` corrected that to -45.91. Two files in the repo contradict each other.

---

## Mobile

**The page is not responsive in production, and the first cause is structural.**

`vanishing-edge-draft2.html` is a fragment. No doctype, no `<html>`, no `<head>`, and **no `<meta name="viewport">`**. It was authored for the Artifact tool, which injects its own skeleton. `src/app/projects/nccf/route.ts` serves it verbatim, so nothing injects it, and a phone lays the page out at roughly 1000px. Measured on a 390px device: `window.innerWidth` reports 1029. Every `max-width` breakpoint therefore never fires.

Note that `route.ts`'s own docblock asserts the file "is a complete standalone HTML document with its own `<head>`." It is not. That comment is how this got past review.

**First fix:** wrap the served output in a real document in the route handler. Wrapping there rather than in the reference file keeps the file editable in the design loop and keeps its identity as the artifact of record.

**Second, the real responsive pass.** Desktop-first stylesheet with mobile rules bolted on per component. Never designed at phone width. Known work once the viewport is fixed:

- Vertical rhythm. `section{padding:15vh 0}` plus `.pull{padding:15vh}` plus the footer's `12vh` margin. On an 844px phone that is ~127px above and below every beat, seven times.
- Type has no mobile step below the clamp floors: `h1` floors at 46px, `h2` at 34px, `.closing.tight` at 26px, all tuned for desktop.
- The interactive. `.labrow` stacks under 900px and the stacked version has never been reviewed. The map falls back to `aspect-ratio:16/10`, which is landscape geometry in a portrait column.
- The coast band's 2:1 viewBox needs its own portrait crop.
- The supergraphic is now container-sized, so it fits by construction, but the overprinted sentence has not been reviewed under 900px.
- The ink field and closing quotes are `vw`-based and untested.
- Photo prints and their halftone shadows at small sizes.
- Tap targets. `.labside button` is roughly 32px tall against a 44px floor.
- Whether the chapter rail earns its place on a phone at all.

---

## Session 5, 2026-08-28 evening

Amendment 05 Phases 1 and 2 are merged and live (`636c8cb`), including the camera fix (`f671b00`).
The page is served as a real document, the responsive pass is in, and production is verified.

### Applied to the reference file this session

- **Headline breaks before the ink-2 question.** `<br>` before the `<em>`. **No extra leading**, deliberately: the colour change carries the separation.
- **Hero rhythm tightened.** `#b1` bottom padding 11vh to 5vh, new `#b2{padding-top:4vh}`, coast band bottom margin 12vh to 7vh. Deck-to-band gap measured at 130px, down from about 234px.
- **Curly apostrophes throughout.** 16 straight apostrophes converted in the prose. The interactive's step notes are JS single-quoted strings and contained none. **All quotes and apostrophes on this page are curly from here on.**

### Decisions taken

- **The phone Contents bar stays.** It was built for phones deliberately. **The open sheet takes the ink colour**, not paper, which also resolves its contrast problem: reversed type on ink clears AA, where the current pale-ink-on-paper links sit at 1.57:1.
- **The desktop rail stays**, and the collisions get designed around rather than architected away. A fly-out bug was considered and rejected: it trades away the always-visible progress indicator, which is the thing providing the depth.
- **Masthead becomes `NCCF × Natrx`**, multiplication sign, matching the BOP lockup.
- **Supergraphic is locked** at the full-bleed numeral with the overprinted sentence.
- **The cost percentage stays on the page.** Dylan's call, made knowing it reconstructs the contract value against the public $30M award.
- **Beat 3 carries no cost figure.** Reviewed and left as is.
- **No password at launch.**

### Open, and this is where we stopped

1. **The interactive's step 3.** It currently returns to the step-1 camera, so the reader goes out, in, and back, and the payoff reads as an absence rather than a finding. Agreed it needs rebuilding. See the section below.
2. ~~The beat order.~~ **Done. See below.**
3. **The page title.** Still a placeholder. The steer is that the story is the approach and the title should answer "why is this news," not "the coast is eroding."
4. **The headline.** Parked. Needs a working session.
5. **Rail label for beat 5** if the collisions get fixed. Editorial, so it needs Dylan.
6. **`og:image`.** Decided it should be the interactive, green survey boxes on the wash with the measured points, rendered at 1200x630. Not built.
7. **The Lise Montefiore review gate.** Still unresolved, still the longest lead time left.
8. **Launch date.** Dylan's. Note the page currently promises the Federation's data goes public "this fall"; if that slips past launch the promise is live on a public page.
9. **Repo out of Insync's sync scope.** Three git incidents today, one costing a working file. Scheduled.

---

## The interactive, where it stands

**The problem.** Step 1 is the full coast, step 3 returns to the full coast. Out, in, back. The only difference at the third stop is faint boxes and a stronger wash, so it reads as a round trip rather than a payoff. It also breaks the original rule that each step changes scale.

**What the data allows.** Searched the repo and the project folder: **the pass-1 change analysis output does not exist in any form.** No hexagons, no change raster, no wetland-change values. It cannot be drawn from what we hold, and a fabricated version is what voided Phase 7.

**What we do own:** 5,004 coastline points with rates, the 39 areas with a worst rate and transect count each, and **`deciles` in `nccf-figdata.json`, the ten-decile concentration curve (43.44, 19.04, and falling). Real, ours, and never drawn.** The bar chart was cut as redundant with the supergraphic, but that judgment predates the interactive's rebuild.

**The direction, agreed 2026-08-28.** Step 1 becomes a conceptual demonstration of the comparison rather than a coverage wash: push into one real stretch of coastline, show marsh at the first date, the same stretch at the second, and the difference, then pull out and sweep the region.

**Two conditions on that, and they are not negotiable.** The marsh band must be visibly schematic and unlike the data views, and the caption must say it demonstrates how the comparison works rather than what it found. Illustrating an operation is legitimate; displaying an invented result is not.

**Held pending the proto-story review.** Dylan's call 2026-08-28: the data ask goes to Nick with the proto-story rather than as a separate request, so the interactive's third step is parked until then. Deliberately parked, not stalled. **The beat swap was decoupled and executed, see below; the dependency runs the other way now, and the interactive must end on something about the method.**

**The ending depends on one thing.** If Nick can supply the 1,354 hexagon centroids with their wetland-change values, step 3 becomes the real agreement between the two passes, which would also let the page *show* the under-four-percent honesty instead of asserting it. If he cannot, step 3 becomes the concentration curve, which is a finding we own outright but which argues against swapping beats 4 and 5, since the interactive would then be about the finding rather than the method.

**Step 2 is good and stays.**

---

## Amendment 06 applied (2026-08-28, Claude Code)

Closed: masthead is the NCCF × Natrx lockup; readable small text (captions,
figure legends, byline) moved to ink-70; inactive rail links to ink-70 with
numbers at ink-45; glosslink text in full ink with the tint underline kept;
glossary tabs regained a visible focus ring; town labels paint above the
measured points (Beaufort legible); coast band's NORTH CAROLINA label moved
clear of the rail; rail gutter added; the phone Contents sheet takes the ink
colour per the 6b decision; share metadata (description, og:*, twitter:card)
added to the served wrapper with og:title mirroring the page title.

Held, per instruction: the lab control states (Task 5: inside the
interactive, which is mid-redesign). Task 8 (get .git out of Insync's sync
scope) is proposed only: options in the PR; Dylan executes.

Amended after the beat swap: the rail-label dependency dissolved ("04 The
method" does not wrap), so 6a closed fully: the gutter experiment was
removed (it caused two other labels to wrap; measured clearances are 78px
to content and 24px to the map label without it), and inactive rail
numbers moved to ink-70 (2.78:1 at ink-45 failed AA; verifier finding).

Still open, unchanged: og:image (needs the pass-2 render at 1200x630),
the interactive rebuild, beat order, title, headline, Montefiore gate,
launch date.

---

## Beats 4 and 5 swapped, 2026-08-28

**The method beat now comes before the finding beat.** `b4` is the method, `b5` is the finding.

**Why, on story grounds alone.** Beat 3 ends on "which stretches to protect, in what order, and on what
evidence." The next beat should be the evidence. It was the conclusion. The tell was that the finding
beat had to stop and explain transects before its number could mean anything, which is method
exposition smuggled into the wrong beat. The locked spine also runs measure-then-find, and the page
was running it backwards.

**An earlier note in this file made the swap depend on how the interactive ends. That was backwards
and is withdrawn.** The order is wrong independently. Deciding the swap constrains the interactive,
not the reverse.

**The consequence, and it is binding.** The interactive now sits in a beat about method, so **step 3
must end on something about the method.** The concentration-curve fallback is therefore off the
table: it would put the finding inside the method beat. If Nick cannot supply the hexagon values,
step 3 needs a different method-serving idea, or the interactive drops to two steps.

### What changed in the file

- The two `<section>` blocks and their ids swapped. The method beat is `b4`, the finding is `b5`.
- Rail labels: **04 The method**, **05 The finding**. The method beat's kicker changed from
  "How it was measured" to "The method". **This also fixes the wrapping rail label**, which was the
  original reason Amendment 06 task 6a needed an editorial decision. **6a no longer needs a new
  string from Dylan.**
- Section headlines unchanged: "More coast than anyone could look at" and "The loss is not spread
  evenly".

### Copy, two edits only

**The transect explanation moved into the method beat**, folded into the second-pass sentence:
Natrx set about 93,000 fixed points along those 2,900 miles, each on land with a line running out to
the water's edge, measured five times across the decade to give a rate.

**The finding beat now opens on the number:** "Half of those 93,000 spots are pulling back faster
than eight and a half inches per year. Four in ten are losing more than a foot." Then the ranking
sentence. Same words as before minus the explanation that moved, with "93,000" carried forward so
the reference survives.

Nothing else moved. Supergraphic, the Dare paragraph, the scale bars, the 90/10 paragraph and the
rest of the method beat are untouched.

### Verified at 1440

Section order and ids correct, interactive in `b4`, supergraphic in `b5`, rail labels and hrefs
correct, scroll-spy tracks every beat, zero page errors.

**One testing note for whoever checks this next:** the page sets `html{scroll-behavior:smooth}`, so
a scripted `scrollTo` followed by a short wait reads the rail mid-animation and looks stuck. Disable
smooth scrolling in the harness before asserting on scroll-spy state.

---

## Correction, 2026-09-02: the screening-to-survey sequence

**An earlier rule in this file said "the wide screen did not select the 39 survey areas." That
overstates the case and is withdrawn.** It was built from interview fragments and was never checked
against the contract. The SOW says the opposite of what we were enforcing.

**Phase II, Wetlands Assessment & Change Analysis:**

> "Natrx will conduct a natural asset inventory of NC's flooded vegetation and a change analysis
> within the region outlined in Figure 1 **to best understand where further analysis is warranted.**
> The change analysis will highlight wetland loss hotspots, and **identify areas addressable for the
> Phase III erosion and carbon analysis.**"

**Phase III, Erosion & Carbon Analysis:**

> "**Once addressable areas are identified during Phase II**, Natrx will conduct spatial analysis to
> model carbon distribution in combination with erosion rates for those areas in order to prioritize
> opportunity sites."

So the wide pass came first and its contracted job was to identify the areas the granular pass would
measure. Nick's own framing matches: *"you can be more intelligent about where you exercise your
shoreline change analysis budget"* (2026-07-22, 13:06).

**What is true, and what the page may say.** The change analysis identified the addressable areas.
The final site list was settled with the Federation, per the SOW's Phase IV: *"The final selection of
shoreline segments will be determined in coordination with NCCF."* And coverage then expanded far
beyond the plan, 25 subprojects becoming 39, to the point where Nick jokes the screening phase was
almost redundant.

**Publishable:** the first pass pointed to the areas worth measuring, and the final list was settled
with the Coastal Federation. Both halves, together.

**Not publishable:** that the screen alone picked the sites, with no client role. And still not
publishable, unchanged: any claim that the wide pass *predicts* erosion. The r² of 0.038 governs that
separately and is untouched by this correction.

**Cost of the error.** This rule was enforced through three editorial sessions and shaped the
interactive twice. Check the contract before writing a rule from an interview.

---

## Session 6, 2026-09-01 / 09-02

**Everything below is in the working tree and uncommitted. `main` is still at `a3ccedd`. The live
site is the 2026-08-28 build and shows none of it.**

### What went into the page

**Beat 2 gained a before/after slider.** NASA Earth Observatory Landsat scenes of the mainland side
of Dare County, 1 October 2005 and 13 October 2024, centred on Manns Harbor. Unlabelled `_lrg`
source images, so the wipe cannot slice a burned-in caption; the dates and the Manns Harbor pin are
DOM elements over the frame. Credit line sits over the image. NASA imagery is usable with credit
(see `OPEN-QUESTIONS.md`). Figure is capped at 620px and measured flush to the text column at 1280,
1440 and 1512, in both quirks and standards mode.

**Dylan reported the slider reading wider than the content rail and it could not be reproduced.**
Measured 620/620/same-left at three widths. His call: not browser zoom, something else, move on.
Left unresolved and noted here so the next person does not re-measure it from scratch.

**Beat 7 copy drafted and in.** Grant, South Atlantic Salt Marsh Initiative, Boyd on Florence, the
datasets going public this fall.

**The interactive was rebuilt as two passes with three notes.** Pass 1 is the satellite screen with
the search corridor drawn on the coast; pass 2 zooms to the measured stretch and paints the
measured shoreline. Copy rewritten in plain sentences, no fragments.

**How the pass-2 map is drawn now, and why.** 5,004 measured points aggregate into 780 short
stretches on a 2.6-unit grid. Each stretch is scored by **how much land it is losing in total**, not
by its median rate, and banded by contribution quartile. Radii run 0.9 to 3.8. Palest painted
first, so the worst marks sit on top.

The check that validates it:

| Share of stretches | Share of all loss |
|---|---|
| top 4.2% | 25% |
| top 12.9% | 50% |
| top 30.4% | 75% |
| **worst-losing 10%** | **43.2%** |

That 43.2% lands on the page's published 43.44%, derived independently at a different unit of
aggregation. The finding survives the change of aggregation, which is the strongest thing we can
say about it.

### Bugs found and fixed this session

- **`mix-blend-mode: multiply` on the points group.** Multiply darkens every overlap, so two pale
  marks rendered darker than one severe one and the colour scale collapsed. Removed. This is what
  Dylan was seeing when he said the map showed no variation.
- **Colouring by median rate showed nothing.** Median answers how fast a stretch typically moves and
  deliberately discards the tail, which is where the whole finding lives. Under median, the darkest
  band held 12.4% of loss. Under sum of loss it holds 43.2%.
- **Z-order inverted.** Stretches were written worst-first, so SVG painted the darkest first and
  every pale mark covered them. Sorted palest-first.
- **`<use href="#ncLand">` for the corridor was invisible.** ID-specificity fill and stroke on
  `#ncLand` beat the `.corr` class inside the use shadow tree. Replaced with a real `<path>` and the
  duplicated `d`, which costs 80KB.
- **Reveals fired out of document order** (Dylan, on beat 7). The single observer used
  `threshold:.18`, so a short paragraph reaches 18% of its own height in fewer scrolled pixels than
  a tall one above it and can beat it in. Text reveals now use a second observer at `threshold:0`
  with `rootMargin:'0px 0px -14% 0px'`, which triggers on the top edge crossing a fixed line and is
  strictly document-ordered for stacked blocks. Graphics keep the area threshold, since the
  coast-band draw and the scale bars want to be properly in view before they animate.

### Open on the interactive, and this is where we stopped

**Dylan's question, unanswered:** on the pass-2 map the cluster at the bottom of the frame, around
Beaufort and Oriental, reads as the heaviest. The page says Dare is worst by far with Hyde second.
Either the map misleads or the copy does, and nobody has checked which. The likely innocent
explanation is that convoluted shoreline packs more stretches into less screen, so a busy area reads
heavy without carrying the most loss. **That is a hypothesis, not an answer.** The test is total
loss per named region, computed and compared against `CLAIMS.md`. **This is a `CLAIMS.md` collision
until someone runs it.**

**Other open items on the interactive:** 84 stretches are gaining ground while the copy says every
mark is losing. The palest band washes out against the white land fill. Whether to label Manns
Harbor on the pass-2 map, which collides with Manteo at about 16px.

**Dylan's call, 2026-09-02: stop.** The interactive is not close enough to justify more of this
session. It picks up in a fresh thread.

### Mobile

**Not started, deliberately.** Dylan's call: the phone pass is not worth doing until the interactive
is right. The rebuilt interactive has never been seen at 390px. `MID_N` was re-derived arithmetically
and never verified visually. The corridor, the new point set and the longer notes are all unchecked
on a phone.

### What is left, in the order it blocks things

1. **Answer the Beaufort question with the data.** Blocks trusting the pass-2 map, and possibly
   blocks a line of Beat 5 copy.
2. **Finish the interactive.** Pass 2's read, the gaining stretches, the palest band, labels.
3. **Commit and deploy.** Five modified files. Nothing from two sessions is live.
4. **Phone pass**, after 1 and 2.
5. **Page title.** Still a placeholder. The steer: why this is news, and the news is the approach.
6. **Headline.** Parked, needs a working session.
7. **`og:image`.** The interactive at pass 2, 1200x630. Not built.
8. **Nick's bundle**, going with the proto-story: hexagon change-analysis values, the image-quality
   artifact, the -45.91 versus -45.60 reconciliation, Navy Shell's county for completeness.
9. **Lise Montefiore review gate.** Open since July. Longest lead time to launch.
10. **Federation ghost forest photo permission**, with Jacob. Asked, not answered.
11. **`INTERVIEW-JACOB-2026-08-17.md` still says the dataset tops out near -15 ft/yr.** `CLAIMS.md`
    says -45.91. Two files in the repo contradict each other.
12. **Insync and `.git`.** Still scheduled, still not done.

---

## Session 7, 2026-09-02

### The Beaufort question is answered, and it is a real collision

Computed total land loss per county from all 93,418 transects, as `rect_width ×
land_change_ft_per_year` summed over eroding transects. Surveyed shoreline only.

| County | Sites | Transects | Miles surveyed | Loss sq ft/yr | Share |
|---|---|---|---|---|---|
| Hyde | 13 | 27,695 | 566 | 4,782,539 | 39.0% |
| Carteret | 14 | 42,926 | 490 | 3,769,808 | 30.7% |
| Dare | 8 | 10,380 | 220 | 2,624,949 | 21.4% |
| Pamlico | 3 | 8,937 | 197 | 895,606 | 7.3% |
| Pender/Onslow | 1 | 3,480 | 79 | 201,614 | 1.6% |

The 780 drawn stretches were reprojected back to lat/lon off the town markers (fit is
sub-pixel, so the map geometry is sound). Of the 101 marks in the two darkest bands:
**Carteret 52, Hyde 33, Dare 14.** Carteret holds 365 of the 780 marks.

**Dylan’s eye was right and the convoluted-shoreline hypothesis is wrong.** The Beaufort
cluster reads heaviest because it is heaviest, on the quantity the map encodes.

**Neither side is wrong. They encode different quantities.** Dare leads every intensity
measure: mean rate −2.08 ft/yr against Hyde’s −1.67 and Carteret’s −1.28, 10.5% of its
transects past 5 ft/yr against 9.4% and 8.9%, 11,960 sq ft lost per surveyed mile against
8,450 and 7,699, and the peak at −45.9. Hyde is second on those, so “Hyde close behind”
survives.

**The collision is one word.** Beat 5 says Dare “is the hardest hit overall,” a few hundred
pixels below a map whose marks mean total land lost, on which Dare is third. Proposed fix,
**not yet applied, Dylan’s call**: cut “overall,” name the metric. “Dare County, which takes
in much of the Outer Banks, is eroding fastest.”

**The larger risk, and it is not fixed by the copy edit.** County totals here rank the survey
allocation, not the counties. Carteret got 490 surveyed miles, Dare 220. Any reporter who
repeats this computation gets a different county ranking out of the page’s own data.

**County assignment is geographic inference** from layer centroids against known place names,
not a boundary-file join. Mouse Harbor, Rattan Bay and Long Shoal River sit near county lines
and could move. None of them changes the ranking.

### The interactive was rebuilt as three stops

Checked against the source calls first, not the synthesis. Nick, 2026-07-22: “It’s basically
telling you there are levels of focus. It’s blurry at the top... You’re starting at the top
and working your way down in a very logical methodological way.” Jacob, 2026-08-17: “I could
throw a dart at the map and find a place that needs a project,” and “now we have the
shorelines prioritized, so that’s step one done.”

The thing to demonstrate is the narrowing, not the concentration statistic. **Dylan’s call:
three stops, no fourth.** A physical-inspection stop was considered and cut, because we do not
know where field visits will happen and the page would be asserting it.

- **01 Before.** The whole coast, undifferentiated. 12,000+ miles.
- **02 Satellite.** A focus scrim narrows to the search region, and a coarse cell grid renders
  the grain the wide pass works at. **The cells are uniform coverage, not results.** The pass-1
  change-analysis output still does not exist in any form and nothing on this map claims to be
  it. The note carries both halves of the 09-02 SOW correction: the screen showed where marsh
  became open water, and the Federation’s own priorities set which stretches got measured.
- **03 Aerial.** Cells drop out, the measured stretches paint in at full resolution. Blurry to
  sharp, which is Nick’s metaphor rendered literally. This also revives the “zoom, blurry to
  sharp” concept beat that `DESIGN-DIRECTION.md` has carried as blocked on imagery since July.
  It was only ever blocked as a photographic effect.

**43.44% is no longer asserted inside the interactive.** It lives in Beat 5 with its own
caption. The interactive’s job is the method.

### Data changes in the map

Regenerated `#ncPts` from the 39 layers on the same 2.6-unit grid and the same
cumulative-loss quartile banding. **778 stretches drawn, 66 net-gaining stretches dropped.**
The copy said every mark was losing and 84 were not; that is now true by construction and the
caption says eroding stretches only. Band counts 28 / 76 / 153 / 521 against the previous
33 / 68 / 136 / 502, so the published concentration check survives the regeneration.

**The palest band was darkened.** Ramp is now #EFC2B2, #E79B80, #DA6A45, alert.

### UI, desktop and mobile

- **The wizard is gone.** No disabled buttons, no “Start over.” A three-segment stepper
  overlays the bottom of the map, 52px desktop and 56px mobile, both clear of the 44px floor.
- **Controls sit on the map**, per Dylan. The left control rail and the `.labside` column are
  retired. `.labrow` is the positioning context; `.labstage`, the legend and the note are its
  children.
- **The note is a card over the map on desktop** at min(38ch, 37%), and drops below the map on
  mobile, where an opaque card was eating two thirds of the frame.
- **Mobile map is portrait**, `aspect-ratio:3/4`, replacing the 16/10 landscape fallback.
- **Legend added.** Four swatches, “land lost / more.” Bottom-right on desktop, above the note
  on mobile. There was none before.
- **Swipe advances the stop** on the stage; arrow keys work on the stepper.
- Cameras re-derived: `MID` is now [382, 120, 566, 356], which fits the whole measured region
  including the Carteret cluster clear of the stepper. `MID_N` [520, 140, 236, 315] and
  `FULL_N` [335, 25, 430, 573] are portrait crops **verified visually at 390**, which
  `MID_N` never was.

Rendered and checked at 390 and 1440 in Chromium, all three stops, zero page errors.

### Open

1. **Beat 5’s “hardest hit overall.”** Dylan’s call, above. Not applied.
2. **The headline.** Dylan’s steer, 2026-09-02: end-goal oriented, in the zone of “before we
   can do anything about the eroding coast we have to know where to act first.” Frames the work
   as responsible rather than merely novel, and it clears the EDITORIAL problem that any
   “but where?” construction implies nobody knew. Not written.
3. **Not deployed.** The rebuild is in the working tree only.
4. **Dead CSS.** The `.labside` and `.labctl` rules are still in the stylesheet and no longer
   match anything. Left in place deliberately this session; sweep them before launch.
5. Unchanged and still open: page title, `og:image`, Nick’s bundle, Montefiore gate, launch
   date, Federation ghost forest permission, the −45.91 / −45.60 reconciliation, the
   `INTERVIEW-JACOB-2026-08-17.md` −15 ft/yr contradiction, Insync and `.git`.

**Correction to session 6’s note.** That session recorded its work as uncommitted with `main`
at `a3ccedd`. It is committed and pushed: `main` and `origin/main` are both at `eb8881d`,
working tree otherwise clean. Whether Vercel has served it is unverified.

---

## Pass 2 is a line, not dots, 2026-09-02

**The root error, found on Dylan's review.** The aerial pass measured a continuous shoreline:
93,017 transects with geometry, ordered by `id`, spaced a median of 112 feet apart. It was
drawn as 778 dots on a 2.6-unit grid. That reads as "they sampled 778 places," which is the
opposite of what happened and the opposite of the method the beat is about.

It also caused the "everything looks worst" complaint, twice. A dot has no length, so a mark
covering half a mile and a mark covering six miles looked identical, and the only way to
encode magnitude was area, which forced acres, which is a unit the reader has no feel for.

**Now drawn as the measured line.** Per layer, transects sorted by `id`, resampled to a
vertex every 0.75 units, broken where consecutive transects are more than 3 units apart,
consecutive same-band vertices merged into polylines. 1,817 polylines in four paths, 79KB.

**Colour is the retreat rate**, and the thresholds are `CLAIMS.md` figures already published
on the page: under 1 ft/yr, 1 to 2, 2 to 5, over 5. Which means 40.7%, 23.5% and 8.3% of
transects fall past those marks, all CONFIRMED. Length is now drawn to scale, so the eye adds
up total loss on its own and the encoding can be the intuitive unit.

**This retires the acres legend** discussed earlier the same day, and the per-stretch acre
bands never shipped. It also retires "eroding stretches only": accreting shore is drawn in the
under-1 band rather than gapped, which is truer to a continuous survey.

**Copy collision, flagged not resolved.** Dylan's line for the note was "The orange indicates
the biggest loss." The encoding is now speed, not amount, so it reads as "The orange is where
the shore is retreating fastest." His words, one clause changed to match what the map does.

**Still homeless.** Removing the captions took out the only statement that the Federation's
own priorities helped set which stretches were measured. The 09-02 SOW correction requires
both halves wherever the page describes the screening-to-survey sequence, and the Beat 4 prose
does not carry it.

---

## Where the interactive landed, 2026-09-02, end of session 7

**Three stops, each one narrower than the last.**

**01 Before.** The whole coast, undifferentiated. The frame is `FULL = [152,20,848,533]`, which
sits inside the land path's bbox (x 108-758, y -90-708) so the state's own western and southern
borders fall outside the picture. Without that the landmass appeared to stop before the box did.

**02 Satellite.** A radial focus scrim narrows to the search region, and coarse 13-unit cells
show the grain the wide pass works at. **The cells sit only where the coastline path runs**,
placed from the `#ncLand` geometry, not from any result. An earlier version clipped them to
land, which put squares inland over farmland the wide pass never looked at.

**03 Aerial.** The measured shoreline itself, drawn as a line.

### The two errors that cost the most, both mine

**Pass 2 was drawn as 778 dots on a grid.** The aerial pass measured a continuous line, 93,017
transects with geometry, ordered by `id`, a median of 112 feet apart. Dots said "they sampled
778 places," which is the opposite of the method the beat is about. It also made "everything
looks worst" unfixable: a dot has no length, so a mark covering half a mile and one covering
six miles read identically, and the only magnitude left to encode was area, which forced acres.
Three rounds of colour and scale tuning were spent on a symptom of the wrong mark type.

**The top band had no identity.** 5-10 ft/yr was `#E2743E` and over-10 was `#EB5C31`. Near
enough the same orange that Dylan asked whether anything cleared 10. It was all there and
invisible. A heavier line was also the wrong instrument for a question about places.

### How pass 2 is drawn now

Per layer, transects sorted by `id`, resampled to a vertex every 0.75 units, broken where
consecutive transects are more than 3 units apart, consecutive same-band vertices merged into
polylines. Coloured by retreat rate at thresholds already in `CLAIMS.md`: under 1, 1-2, 2-5,
5-10, over 10 ft/yr. **Length is drawn to scale**, so the eye integrates total loss on its own
and the legend can use feet per year, which is the unit a reader has a feel for.

**The over-10 shoreline clusters into 17 zone markers**, a ringed disc sized by the shoreline
each holds, painted above the ramp. That is the decision-support read: 17 places, about 17
miles, out of 2,900. The four lower bands were lightened to give the rings room.

### Interactive UI

Wizard controls retired. A three-segment stepper overlays the bottom of the map at every width,
52px desktop and 56px phone. The note is a card over the map on desktop at min(38ch, 37%) and
drops below the map on the phone, where an opaque card was eating two thirds of the frame. Map
is square on the phone. Legend sits bottom right on the map at every width. Swipe advances the
stop; arrow keys work on the stepper. Captions under the interactive removed at Dylan's
instruction.

### Copy

All three step notes are Dylan's, applied as written, with one clause changed and flagged: his
"The orange indicates the biggest loss" became "the orange is where the shore is retreating
fastest," because the encoding is speed rather than amount.

### Open

1. **Beat 5's "hardest hit overall."** Unresolved since the Beaufort finding. Dylan's call.
2. **The Federation-priorities caveat has no home.** Removing the captions took out the only
   place saying the Federation's own priorities helped set which stretches were measured. The
   09-02 SOW correction requires both halves wherever the page describes the sequence, and the
   Beat 4 prose does not carry it.
3. **The zone count is a property of our rendering.** `CLAIMS.md` carries it as PENDING with the
   method note. The miles and the 1.96% are the defensible forms.
4. **Dead CSS.** `.labside`, `.labctl` and the retired `#ncPts` band rules no longer match
   anything. Sweep before launch.
5. **Not deployed.** Everything from sessions 6 and 7 is committed to `main` but the live site
   has not been rebuilt.
6. Unchanged: page title, headline, `og:image`, Nick's bundle, Montefiore gate, launch date,
   ghost forest permission, the -45.91 / -45.60 reconciliation, the Jacob interview's -15 ft/yr
   contradiction, Insync and `.git`.

**Note on `.git`.** Git cannot delete its own lock files in this folder, so every write leaves a
stale `index.lock` or `HEAD.lock`. Worked around by moving them aside before each operation;
several `.git/.stale-*` files are now sitting there and need deleting by hand.

---

## Mobile pass and a cleanup that was reverted, 2026-09-02

### Mobile, verified at 360, 390 and 430

Measured, not eyeballed. No horizontal overflow at any width, document width equals viewport.

- **The before/after wipe blocked scrolling.** `.ba` carried `touch-action:none`, so a thumb
  landing anywhere on that figure could not scroll the page past it. Now `pan-y`: the page
  scrolls, a horizontal drag still works the wipe.
- **Only sub-44px target on the page was the glossary button** at 42px. Now 44.
- **The interactive's legend covered the Beaufort and Oriental zones** on the phone crop, and
  stood 96px tall over a 342px map. Moved to the top left, the emptiest quarter of `MID_N`,
  and slimmed to 84px.
- Checked and already correct: footer clears the fixed Contents bar by 76px, type floors
  (h1 38, h2 27, deck 19, body 17), the supergraphic fits its column by container query with
  the percent sign 5px inside the edge, the overprint sits below the numeral rather than over
  it, and the three interactive stops all read at 390.

### The dead CSS is real, and removing it needs its own pass

An automated prune was written, run, and **reverted**. It removed 126 rules and 10KB, and it
silently dropped `footer .fbar{padding-bottom:calc(24px + 52px)}` from taking effect, which cost
52px of clearance under the phone Contents bar. Cause not fully established. Not worth 0.1% of
the file.

**Verified dead**, by scanning every CSS selector against markup and script, with base64 and SVG
path data excluded so short tokens do not false-positive:

`.bignum .byline .callout .cred .dec .decax .decbar .decfoot .decrow .e1 .e2 .e3 .e4 .figlegend
.herolab .hide .labbar .labctl .labctl-in .labctl-lab .labside .ladder .lbl .lrow .nm .photo
.reset .sgkey .sgsplit .stats .take .tk .txt .val` and `#heroArt #ncPts`

About 154 CSS lines. `.labside`, `.labctl*` and `.labbar` are mine, orphaned by the interactive
rebuild this session; the rest predate it.

**Why it was not removed by hand either.** The dead rules interleave with live ones at one and
two line gaps, so range deletion takes working CSS with it. This wants the harness: baseline
NCCF at 360/390/768/1440, prune, diff. `harness/check.mjs` does exactly that but is currently
BOP-specific.

**Do not remove `#ncFast`.** The empty group is still in the markup, and `.decbar i` shares a
rule with the live `.scale .bfill`.


---

## Session 8, 2026-09-18

Five fixes on the page, one new asset, and a repo cleanup. Every item in the open list at the
bottom was re-checked against the page and the data files rather than copied forward from
2026-09-02, and six of them turned out to be closed already.

### The scale bar bled because the halftone was too fine, and 3x renders hid it

The bar carried a 4.6px dot pitch inside a 26px bar. At that ratio the dots touch, so at device
pixel ratio 1 the bar closed into a solid green band with pinholes and no visible edge. It looked
correct in every render taken at 3x, which is why it was diagnosed three times without once
being fixed: at 3x the pitch is effectively 13.8 device pixels and the dots separate.

Now `#hsbar` is pitch 7.5 with a circle radius of 2.85, and `#tbDot` is dilate radius 0.20 with a
0.42 blur, so the bar ends read ragged the way the photo plates do. Commit `fbc49f8`.

**The rule, so this is not diagnosed a fourth time: halftone work is verified at 1x.** A screenshot
at 2x or 3x proves nothing about a halftone, because the artifact being looked for is dots closing
into a solid at the device pixel grid. Check at device pixel ratio 1 first, then confirm the
retina render separately.

Note that the photo plates (`#psgh`, `#psls`, `#psin`) still run at 4.5 pitch with radius 1.930,
and correctly so. They sit on large images where a coarse screen would be obvious. The 7.5 pitch
is specific to the thin 26px bar.

### Rail jumps replayed every beat they skipped

A rail click can cross a dozen reveal targets. The reveal observer staggered them 90ms apart the
way a scroll stagger works, so a jump past several beats spent seconds playing back everything it
skipped before the content the reader asked for appeared. While a jump is in flight, `jumping` is
set and every reveal fires at once with its transition delay zeroed.

The landing is re-asserted on `scrollend`, because `scrollIntoView` fixes its stop point at click
time and three unsized images decoding mid-flight moved the page underneath it, which is why the
eyebrow sometimes sat off the top. Those three images now carry intrinsic `width` and `height`.
The other two content images already reserved their space through an inline `aspect-ratio`, so the
whole set is layout-stable now.

`scrollend` is feature-detected, with a 1600ms timeout as the fallback for browsers that do not
fire it. Commit `bde04ca`.

### One green for every em that sits on paper

`--em` is `#2C7F6D` at 4.61:1 against the paper. It replaces two greens that were both too light
to carry text: `--tint` at 2.76:1, and the headline's own `#2E8371` at 4.37:1, neither of which
cleared AA at body size. `#2E8371` no longer appears anywhere in the file.

The pull-quote em is the one exception and stays `#7FD8C4`, because it sits on the ink block where
it measures 9.42:1. Inverting that one to `--em` would have made it unreadable. So the rule is by
background, not by element: `--em` on paper, `#7FD8C4` on ink. Commit `1a553e7`.

### 72 dead CSS rules removed, gated on a render diff rather than a text scan

96 lines, 6.6KB. Commit `cca46cc`. The method matters, because the text-scan version of this job
was written, run and reverted on 2026-09-02 after it silently dropped 52px of mobile footer
clearance.

**The method that worked.** Walk `document.styleSheets` in a real browser at 360, 390, 768, 1080
and 1440, with reveals forced in, the glossary open and all three interactive stops visited, then
test each selector against the live DOM. Keep any selector whose class or id token appears
anywhere in the fragment's markup or script regardless of what the DOM says, which is what
protects `.pl` and anything else created by the reveal JS at runtime. Scope the prune to the
fragment's own style blocks and never to `nccf.css`, which also serves the login and scaffold
pages and will look dead from inside this one page. Then diff full-page renders before and after
at every width, plus the glossary drawer and all three interactive stops.

**The charset trap, which cost the first run.** The fragment carries no `<meta charset>`, because
`route.ts` adds it when it wraps the fragment in a real document. Load the fragment over `file://`
and the browser sniffs the encoding instead, so the two copies can be sniffed differently, the
headline reflows as mojibake, and the harness reports a 24px regression at 768 that does not
exist. A `file://` diff needs a charset injected into both copies before anything it says can be
believed.

**The sweep did not finish the job.** It was finished later the same day, under the same gate.
See "The sweep is finished" below.

### The share card carries the headline

`public/images/og-nccf.png`, 1200x630, headline plus the NCCF x Natrx lockup on paper. Commit
`312c9e0`. og:image had been deferred pending a pass-2 render of the interactive. That is reversed:
the interactive is a hairline coastline over 780 aggregated stretches, a feed thumbnail gives it
roughly 250px, and it turns to mush at that size. The headline is the one thing that survives.

The card is built from `reference/og-nccf-source.html`, a purpose-built 1200x630 frame rather than
a crop of the page. The page sets its h1 on a viewport clamp and its masthead at 13px, both tuned
for a browser window, so cropping that to 630px of height gives type composed for the wrong box.
The source frame fits the headline by binary search against the available height, so the render is
reproducible rather than hand-tuned. Everything else is carried over verbatim: paper `#FAFAFA`,
ink `#121D54`, the second clause in `--em`, the multiply blend, the `tb` filter, and the 170px
grain tile.

`scripts/render-og-nccf.mjs` drives it with Playwright and throws if the webfonts fail to load,
rather than shipping a card set in a fallback face.

**Re-run the render after any headline edit, or the card quotes a dead headline:**

```
node scripts/render-og-nccf.mjs
```

All four tags are in `route.ts`: `og:image`, `og:image:width`, `og:image:height` and
`og:image:alt`. The URL is absolute and taken from `x-forwarded-host` and `x-forwarded-proto`,
with `request.url` as the fallback for a direct hit, because this page answers on localhost, the
Vercel preview domain and `nccf.natrx.report`. That is the only reason the document is now
assembled per request. The fragment is still read from disk once at module load, and the literal
`process.cwd()` join that Vercel's output file tracing follows is untouched.

### Git housekeeping

The 31 zero-byte stale lock files in `.git/` are deleted, and the 188 orphaned `tmp_obj_*` objects
are gone. `git fsck` reports only dangling commits and blobs, which are the expected residue of the
reverted prune and need no action.

The underlying problem is unchanged. Git still cannot delete its own lock files in this folder
because Insync holds them, so every write can leave an `index.lock` or `HEAD.lock` behind. The
workaround is still to move the lock aside and retry, and the debris still needs sweeping by hand
afterwards.

### Environment note: the Playwright browser path is per machine

A brief handed to a session hardcoded `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`. That
path is the cloud container only and does not exist on darwin, where the browser is the
npx-cached Playwright 1.62.1 with `chromium_headless_shell` under
`~/Library/Caches/ms-playwright`. `render-og-nccf.mjs` reads `PLAYWRIGHT_MODULE` and `PW_CHROMIUM`
so it runs in either place without editing:

```
PLAYWRIGHT_MODULE=/Users/dylandibona/.npm/_npx/<hash>/node_modules/playwright/index.mjs \
  node scripts/render-og-nccf.mjs
```

**Do not hardcode a browser path in a brief again.** Name the tool and let the script resolve the
binary.

### The sweep is finished, and the guess about why it stalled was wrong

Two explanations were on the table for the 21 rules the 72-rule sweep left behind. Both were
tested against the artifacts before anything was changed, and the one written up earlier in this
entry turned out to be false.

**A, that the keep-rule's token search leaked stylesheet text, is falsified.** If the corpus had
included the stylesheet, every selector would have matched itself inside its own rule and nothing
could ever have been pruned. Testing that directly: of the 72 rules the sweep did remove, 71 would
have survived under a leaked corpus. The one exception is `strong`, which carries no class or id
token at all. The corpus was clean. This was a guess written up as a likely cause, and it was
wrong.

**B, that a group survives when only some of its members are dead, is confirmed, but it never
applied to the 21.** Zero mixed groups were removed by the sweep. All 21 of the rules in question
are pure dead groups, so B does not explain any of them.

**What actually held, for 16 of the 21: the sweep never descended into `@media`.** All 72 removals
sit at the top level and not one is inside a media block. `CSSMediaRule` has no `selectorText`, so
a walk that reads that property straight off each rule skips media blocks silently. That is a
whole class of rule the first pass could not see.

**The remaining 5 are top level and not explained.** `#heroArt`, `.callout`, `.labctl` and two
`.labside button` rules. Each has a same-selector twin elsewhere in the file that the sweep did
remove, so it was not keyed on selector text alone. The sweep script was never committed, so the
mechanism is not recoverable from what is in the repo. Recording the gap rather than inventing a
cause for it.

**What was removed.** 21 pure dead groups dropped outright. 12 mixed groups split, dead members
only, live members and their declarations untouched: the `#ncPts` family, `.decbar i` out of
`.decbar i,.scale .bfill`, `.sgsplit b` out of `.figure svg,.sgnum,.sgsplit b`, and `.decfoot` and
`.decfoot::before` out of their `.scale .srow` pairs. 6 media blocks left empty by the drops were
removed. 4 section comments that now headed nothing went with them. 401 rules to 380, 1,903 bytes.

`nccf.css` was not touched. It serves the login and scaffold pages too, so it cannot be pruned
against this page alone.

**Nothing dead is left, and the keep-rule still protects what it should.** Walking
`document.styleSheets` at 360, 390, 768, 1080 and 1440, with reveals forced in, the glossary open
and all three stops visited, leaves 49 selectors that match nothing at rest. Every one of them is
required by the keep-rule, because its class or id token appears in the fragment's markup or
script. `.pl` is the case that rule exists for, since the reveal JS creates it. `.figure` is the
instructive one: the token `figure` is in the markup, but as the element `<figure>` rather than as
a class, so the rule keeps a genuinely dead selector. That is the rule being conservative in the
direction it should be.

**The gate is committed this time.** `harness/nccf/css-diff.mjs`, which is the reason the first
text-scan attempt was reverted and this one was not. It renders both copies at 360, 390, 768 and
1440, plus the glossary drawer and all three interactive stops at 390 and 1440, and requires every
state to be pixel identical. It injects the charset into both copies, and it gives each stop
2000ms to let the viewBox camera land. It also adds a reduced-motion pass, which the earlier gate
did not have and needed: `.decbar i,.scale .bfill` lives inside
`@media(prefers-reduced-motion:reduce)`, and an edit to a rule in there is invisible to every
other state in the list. Final run: 14 states, all zero.

**One thing the gate does not owe you, recorded in `harness/nccf/NOISE_FLOOR.md`.** A 1440-width
state intermittently reports exactly 3 differing pixels. It is the same three pixels every time,
one least-significant bit apart, on the antialiased edge of the `#ncZones` marker circles. It is
not content-dependent: diffing the fragment against a byte-identical copy of itself fired it once
in ten runs. It is not a settle problem either, since ten runs at a 2000ms glossary settle fired
it twice. The gate is deliberately left strict at `threshold: 0` rather than tuned to swallow it,
because three pixels of slack is also enough slack to hide the 52px footer regression that got the
first attempt reverted.

### Em dashes, both files at zero

The three left in this file from the 2026-08-28 entry are now colons. Only the punctuation
changed; those entries are frozen history and the wording is untouched.

Removing the dead rules also orphaned two CSS comments that carried em dashes, and a third and
fourth that carried none. All four are gone with the rules they described. Two more em dashes
survived in comments attached to live rules, at the `.labrow` height override and the mobile type
floors, and both are now colons. The fragment and this file are both at zero.

### 43.44% reproduces, and the method answers a different question

Regenerate with `node scripts/nccf-concentration.mjs`, committed so this is never derived from
scratch a third time. Full method table in `CLAIMS.md`.

**The method was recorded all along.** An earlier note in this entry said no method was written
down. That was wrong. `CLAIMS.md` already said "all ~76k eroding points equally weighted," and
that is exactly it: rank the 76,052 eroding transects by rate, take the top tenth **by transect
count**, report their share of the **summed rate**. It returns 43.4374%, and it reproduces all ten
deciles in `nccf-figdata.json` to within 0.004 points, so provenance is settled.

**The method does not support the sentence it is printed under.** The page says *"nearly half of
all the land lost came from one tenth of the eroding shoreline."* Both halves of that are length
claims, and equal weighting supplies neither.

- `rect_width`, the coast each transect stands for, runs from 1.02 to 172.96 feet, median 95.18,
  coefficient of variation 0.49. The top 7,605 transects by count cover 105.2 miles, which is
  **8.23%** of the 1,278 miles of eroding shoreline, not a tenth.
- The bias is systematic rather than noise. The fastest tenth sit on stretches averaging 73.0 feet
  against 90.5 for the rest, so they stand for less coast than average and their share is inflated.
- Land lost is an area, rate times width. Summing bare rates never computes one.

**The figure the sentence describes is 45.81%.** Top tenth of the eroding shoreline by length,
share of land lost. Robust: splitting the boundary transect instead of excluding it moves it by
0.0001 points.

**The prose survives either way, and reads truer under the correct figure.** "Nearly half" is
closer at 45.81 than at 43.44, and "one tenth of the eroding shoreline" becomes literally true
under length weighting where the published method makes it 8.23%.

Every candidate was tested and is tabulated in `CLAIMS.md`: ranking by total loss instead of rate,
the full 93,418 population, dropping the 401 null-geometry features, r squared thresholds from 0.3
to 0.95, aggregating into 780 stretches first, and letting accretion offset the denominator. None
returns 43.44. The r squared 0.5 row corroborates the method independently, since this register's
own robustness note predicts about 39% and equal weighting there gives 39.34%.

**The page was not touched.** Whether to republish 45.81, keep 43.44 with a method note, or drop
the decimal and keep "nearly half" is Dylan's call.

### The Federation caveat, placed on the second attempt

The withdrawn line made the Federation the sole decider and carried an unsourced clause. The
replacement was checked against the same three rows before going anywhere near the page, and it
passes.

Placed verbatim in Beat 4, at the end of the two-pass description and immediately before the
interactive, which is as close as the running prose gets to where the caption that used to carry
this sat:

> The wide pass narrowed the coast to the stretches worth a closer look. Which of those got
> measured in detail was settled with the Federation.

Clause one rests on the CONFIRMED row that the change analysis identified the areas addressable
for the granular pass, and on SOW Phase II's "where further analysis is warranted." It says
narrowed rather than selected, so the screen is not made the decider. Clause two rests on the
CONFIRMED row that the final selection was determined in coordination with NCCF, which is SOW
Phase IV verbatim, and "settled with" keeps it joint. "Which of those" scopes the choice to the
wide pass's output, matching Phase III's "once addressable areas are identified during Phase II."

Both halves present, neither party alone, nothing asserted that the register does not carry. The
blocked prediction claim is untouched, because "worth a closer look" is about where to spend the
measuring budget rather than about predicting rates.

Verified at 390 and 1440: the text serves character for character, and the reveal order through
Beat 4 is unchanged, one target added at index 6, none removed, relative order of all twelve
pre-existing targets identical at both widths. Recorded in `EDITORIAL.md` and `CLAIMS.md`.

### Em dashes, the platform comments

The last six, two in `tenants.ts` and four in `route.ts`, are gone. Punctuation only. The pair
bracketing the design-of-record path became a matched pair of commas; the rest took colons or
commas as the sentence wanted. Comments only, so the served document is unchanged.

### Closed this session, with the check that closed each one

| Item | Closed because |
|---|---|
| `og:image` | Built and wired, commit `312c9e0`. The PNG is 1200x630 and all four tags are in `route.ts`. This appears as open in five earlier sections of this file. Those are historical entries and are left alone. |
| Beat 5 "hardest hit overall" | The phrase is gone from the page. It now reads "Dare County, which takes in much of the Outer Banks, is eroding fastest. Hyde County, on the mainland to the southwest, is close behind." Fixed in `e78218b`. |
| Page title | Set to "Measuring Shoreline Erosion in Eastern North Carolina", and Dylan has confirmed it stays. |
| Favicon | Wired in both places: `route.ts` emits the `<link rel="icon">` on the fragment wrapper, and `layout.tsx` carries `icon: '/images/favicon.png'` for the gate and scaffold pages. The file is present. |
| em contrast | Closed by the `--em` change above. |
| Dead CSS | Closed. The 72-rule sweep ran, and the 33 rules it left behind were finished off later the same day under the same render gate. Zero dead selectors remain. See "The sweep is finished" below. |

### The page is open, noindexed, and live, 2026-09-18 afternoon

**The gate is off.** The nccf tenant was `accessMode: 'gated'`, so the root answered 307 to
`/login`. It is now `public`, following the precedent set when BOP was ungated on 2026-07-15:
`accessMode` to public and `passwordHash` to null, with a dated comment. The hash stays in the
history of `tenants.ts` if the page ever needs re-gating, and re-gating is that one registry entry
rather than anything in the gate code. Commit `f83d0c1`.

None of the auth machinery was removed. `gate.ts`, `credentials.ts`, `/api/auth/login` and every
project's login UI are all still there, nccf's included. The middleware matcher is unchanged: it
already excluded `images`, which is why the share card serves without a cookie and why nothing had
to be widened to make that check pass.

**Every tenant on the platform was checked, including the ones expected to stay put.** By Host header against a local server,
before and after, and again against production after the deploy:

| Host | Before | After | Verdict |
|---|---|---|---|
| `bop.natrx.report` | 200 | 200 | unchanged, still public |
| `demo.natrx.report` | 307 to /login | 307 to /login | unchanged, still gated |
| `nccf.natrx.report` | 307 to /login | 200, no redirect | the intended change |
| `natrx.report` | 302 to natrx.io | 302 to natrx.io | unchanged |
| `www.natrx.report` | 302 to natrx.io | 302 to natrx.io | unchanged |
| `nosuch.natrx.report` | 404 | 404 | unchanged |

demo's `/login` still serves 200, so its gate is intact rather than merely redirecting into a
hole. The diff touches only the nccf object, so the bop and demo entries are byte-identical to
what they were, which is the strongest form of that check.

**noindex until the Federation announces.** Commit `71fd022` adds
`<meta name="robots" content="noindex, nofollow">` to the wrapper alongside the share metadata.
Open access without it would let search engines index the story before the Federation has
announced it.

The removal condition is in the comment above the block, and it is one line: delete the robots
line at launch and nothing else in that file changes.

This deliberately does not block unfurling. Slack, iMessage and LinkedIn read og: tags and ignore
robots, so a shared link still previews with the card. noindex governs search engines, not
unfurlers. The og: tags were not touched: the diff is one meta line plus a comment, and the served
document still carries all nine share tags exactly as before.

**Live, verified against production.** Deployment `dpl_CFzB5DbWvJtxhM4SV1aYGT88B9kW`, readyState
READY, target production, branch main, commit SHA `71fd0229dd782efe9971a86a65cdfc8771771fb5`,
which matches local HEAD. The SHA came from the Vercel API because `vercel inspect` does not print
it. Checked after READY, not off a queued or building state.

- `nccf.natrx.report/` returns 200 with zero redirects and serves the story.
- `nccf.natrx.report/images/og-nccf.png` returns 200 as `image/png` with no cookie.
- All four share-card tags resolve against the real host:
  `og:image` is `https://nccf.natrx.report/images/og-nccf.png`, with width 1200, height 630 and
  the alt text. The URL in the tag fetches 200 `image/png`.
- The robots meta is present.
- No `localhost` appears anywhere in the served head, which is the failure mode the
  request-origin logic exists to prevent.

### The Federation caveat was not placed, and why

The line supplied for Beat 4 was to be applied exactly as written, with an instruction to stop and
flag rather than resolve if it collided with `CLAIMS.md`. It collides, so it was not placed and no
alternative was drafted.

The line: *"Which stretches got measured was the Federation's call, shaped by where it already
works. What was new was measuring every one of them to the same standard, including the places
nobody could reach on foot."*

Three collisions, all against rows the register marks CONFIRMED or WITHDRAWN:

1. **`CLAIMS.md` line 307, CONFIRMED:** the change analysis identified the areas addressable for
   the granular pass, per SOW Phases II and III. "Was the Federation's call" writes the wide pass
   out of a selection the contract gives it.
2. **`CLAIMS.md` line 308, CONFIRMED:** SOW Phase IV says the final selection was determined *in
   coordination with* NCCF. "The Federation's call" makes NCCF the decider rather than a
   co-decider.
3. **`CLAIMS.md` line 310, WITHDRAWN:** "the wide screen did not select the 39 survey areas" was
   withdrawn on 2026-09-02 as an overstatement enforced for three sessions. Attributing the
   selection wholly to the Federation is that same withdrawn claim from the other side.

The 2026-09-02 correction is explicit that the publishable form is both halves together: the first
pass pointed to the areas worth measuring, and the final list was settled with the Federation. It
lists "the screen alone picked the sites, with no client role" as not publishable, and the supplied
line is the mirror of that. The caption this line was meant to replace carried both halves, as
recorded above under the 03 Aerial note.

Separately, **"shaped by where it already works" has no source.** No row in `CLAIMS.md` supports
it. The nearest thing is this file's own paraphrase, "the Federation's own priorities," which is a
summary of SOW Phase IV coordination rather than a claim about where the Federation already
operates. As written it would put a new factual assertion about how NCCF chose onto the page
without a source behind it.

**The open item stays open.** The caveat still has no home in Beat 4.

### The Jacob contradiction, resolved as stale rather than wrong

Investigated, not edited. The finding is that the contradiction is real but misattributed, and
that nothing on the page is at risk.

**Jacob did not say it.** Line 131 of `INTERVIEW-JACOB-2026-08-17.md` is the note-writer's own
annotation under the heading "The 50 ft/yr figure in this interview," not a quotation. It reads:
*"`CLAIMS.md` traces the figure to the Wetland Stop-Loss memo (Gulf reef projects, 15 to 150
ft/yr), not to the NCCF dataset, which tops out near -15 ft/yr."* So it asserts a maximum rate for
the NCCF dataset, over the 2012 to 2022 aerial pass: a rate, and a single worst case, not a total
and not an average.

**Recomputed from the repo's own 39 layers, 93,418 transects, not from either document:**

| Quantity | Value |
|---|---|
| Peak erosion rate | **-45.9074 ft/yr**, Navy Shell, transect id 200, r² = 0.982 |
| The six worst transects | all Navy Shell |
| Transects at or beyond -15 ft/yr | **423**, 0.45% of all transects |
| Transects at or beyond -45 ft/yr | 2 |

**The interview figure is wrong, not a different quantity under a different name.** It states the
dataset maximum, and the dataset maximum is 3.06 times larger. 423 transects exceed the figure it
gives as the ceiling.

**It is stale rather than independently wrong.** `CLAIMS.md` line 37 already records this: an
earlier version of the register carried -15, that was corrected to -45.91 on 2026-08-27, and the
interview file was written 2026-08-17 and still quotes the pre-correction register. Jacob's own
contribution on magnitude was that he is "desensitized to like fifty feet" and that some NC areas
approach Louisiana rates, which sits with a 46 ft/yr peak and not with 15.

**Nothing on the page is falsified, because the figure is not correct.** Had it been, it would have
taken out Beat 5's "at the worst single spot measured, the marsh edge pulled back about 46 feet in
one year," the stat tile reading "the worst spot measured 45.9 ft," and the to-scale comparison
against the 0.7 ft typical spot, whose whole point is the ratio.

**Every page figure that can be recomputed reconciles.** 76,052 eroding points, exact. Peak 45.9 ft,
exact. Median retreat 0.72 ft, 8.6 inches, against the page's "eight and a half inches" and its
0.7 ft tile, on the page's own denominator of all 93,418 spots. Four in ten past 1 ft/yr, 40.68%.
1.96% past 10 ft/yr, exact.

**Bonus: the -45.91 and -45.60 reconciliation closes.** They were never competing values for one
quantity. In `339_navy_shell.geojson`, `land_change_ft_per_year` bottoms out at **-45.9074** on
transect 200 with r² 0.982, while `epr_ft_per_year`, the End Point Rate, bottoms out at
**-45.6038** on transect 210 with r² 0.944. `CLAIMS.md` line 246 records "-45.60 ft/yr, r² =
0.944," and that r² belongs to transect 210, so the register read the End Point Rate column for
one transect and the regression column for another. There is no data disagreement to reconcile.

**One observation outside the ask.** The page's 43.44% concentration figure did not reproduce
under either obvious reading: a top tenth of eroding transects by count gives 41.22%, and a top
tenth of eroding shoreline by length gives 45.81%. The published 43.44% sits between them, so a
third method is in play. The prose hedge, "nearly half," holds under all three, so this is not a
correction, only a note that the method behind that specific number is not written down anywhere
found.

### Open

Checked against the page, `CLAIMS.md` and production on 2026-09-18.

1. **Dead CSS. Closed, later the same day.** The residue is gone and the diagnosis that was
   guessed at here has been settled by measurement. See "The sweep is finished" below for the
   numbers and the method. Nothing dead is left: every selector in the fragment that still
   matches nothing is one the keep-rule requires, and there are 49 of those.

2. **The Federation caveat. CLOSED 2026-09-18, second attempt.** Placed verbatim in Beat 4, at
   the end of the two-pass description and immediately before the interactive: *"The wide pass
   narrowed the coast to the stretches worth a closer look. Which of those got measured in detail
   was settled with the Federation."* Both halves present, neither party the sole decider, both
   clauses traced to confirmed rows before placing. Recorded in `EDITORIAL.md` and `CLAIMS.md`.
   Reveal order through Beat 4 verified unchanged at 390 and 1440.

3. **43.44% versus 45.81%, on the page now, Dylan's call.** The published figure reproduces
   exactly, under the method this register already recorded as "all ~76k eroding points equally
   weighted." That method does not match the sentence printed above it. It selects a tenth of the
   *transects*, which is 8.23% of the eroding shoreline rather than a tenth, and it sums bare
   rates rather than land lost, which is rate times the width each transect represents. The figure
   the sentence describes is 45.81%. Both readings leave "nearly half" true, and "one tenth of the
   eroding shoreline" becomes literally true only under the 45.81 method. The page was not
   touched. Full method comparison and every rejected candidate in `CLAIMS.md`, regenerate with
   `node scripts/nccf-concentration.mjs`.

4. **The zone count is a property of our rendering.** `CLAIMS.md` line 367 still carries it as
   PENDING with the method note. The miles and the 1.96% are the defensible forms.

5. **Not deployed. CLOSED 2026-09-18.** Pushed and live. Production deployment
   `dpl_CFzB5DbWvJtxhM4SV1aYGT88B9kW` reached READY on commit
   `71fd0229dd782efe9971a86a65cdfc8771771fb5`, matching local HEAD, and
   `nccf.natrx.report` serves the page at 200 with no redirect. Everything from sessions 6, 7 and
   8 is on the site.

6. **The share card could not unfurl while the page was gated. CLOSED 2026-09-18, retired by
   the gate removal.** The 307 to `/login` is gone, so an unfurler reaching the public URL now
   gets the document and its og: tags directly. The 2026-09-18 decision to leave `/login` bare is
   moot: nothing is sent there any more. Verified live, all four og:image tags resolving against
   `https://nccf.natrx.report` and the image itself fetching 200 as `image/png`. noindex keeps
   search engines out without touching unfurling.

7. **The Jacob interview's -15 ft/yr. Investigated 2026-09-18, Dylan's editorial call.** The
   figure is wrong and is not Jacob's: line 131 is the note-writer's annotation quoting a
   superseded version of `CLAIMS.md`. Recomputed peak is -45.9074 ft/yr and 423 transects exceed
   -15. Nothing on the page is falsified. The interview file sits outside this repo, at
   `NCCF x Natrx/files/`, so a repo-only grep still reports it fixed. Fixing that file is
   Dylan's call, not a page change. See "The Jacob contradiction" above.

8. **The -45.91 and -45.60 reconciliation. CLOSED 2026-09-18.** There was never a
   disagreement. -45.9074 is the minimum of `land_change_ft_per_year` on transect 200;
   -45.6038 is the minimum of `epr_ft_per_year`, the End Point Rate, on transect 210. Two
   different statistics on two different transects. `CLAIMS.md` line 255 can drop its
   "reconcile before print," and line 246 should say which column it is quoting.

9. **Ghost forest photograph permission.** `OPEN-QUESTIONS.md` line 186. Asked of Jacob, not
   answered.

10. **Carried forward, unverifiable from the repo:** Nick's bundle, the Montefiore gate, and the
   launch date.

11. **Insync and `.git`.** The debris is swept, the cause is not. See the housekeeping note above.

---

## Session 9, 2026-09-20: the CTO review

Nick reviewed the live page. Four things came out of it, three applied and one left open because
the data cannot settle it.

### 2,900 miles is not computable from our data, and neither is 2,500

Regenerate with `node scripts/nccf-shoreline-length.mjs`. Full record in `CLAIMS.md`.

**Nick is the source of the 2,900 he is now correcting.** `CLAIMS.md` recorded it as his: "25
desktop analyses, 39 subprojects, ~2,900 miles of shoreline including internal water features,
800+ sq mi." He has now marked it wrong twice and said 2,500. So this is the CTO revising his own
figure rather than the page disagreeing with the data.

| Measure | Miles |
|---|---|
| `rect_width` summed over all 93,418 transects | **1,550.8** |
| `rect_width` over the 76,052 eroding transects | 1,278.3 |
| `rect_width` excluding the 401 null-geometry features | 1,538.4 |
| those 401 alone | 12.4 |
| geodesic polyline, within-run gaps only | 1,724.6 |
| the same, plus half a spacing at each of 3,426 run ends | 1,795.9 |

**No subset reaches 2,500.** Summing `rect_width` over every transect is the ceiling at 1,550.8
miles and every subset is smaller by construction. 2,500 needs 1.61 times that, 2,900 needs 1.87.

**The two methods disagree by about 11 percent**, because `rect_width` has a median of 95.1 feet
against a median geodesic spacing of 109.3. The rectangles do not tile the shore continuously.

**One near-miss, recorded so nobody reaches for it.** The polyline with a 5,000 foot break
tolerance returns 2,467.9 miles, which looks like 2,500 and is not shoreline: it includes 653
miles of 1k to 5k jumps and 1,672 miles of 5k to 20k jumps connecting disjoint runs across open
water. 96.35% of consecutive gaps are under 200 feet.

**The likely explanation, unconfirmed.** Nick's qualifier is "including internal water features."
A footprint measure counting the full convoluted shoreline inside the study area can legitimately
exceed what the transects span, which would make 2,500 and 1,551 two different quantities rather
than two answers to one question. **This needs Nick to say what his number counts.** The page
still runs 2,900 in four places and was not touched.

### The concentration figure is now 45.81%

43.44 measured neither land nor shoreline while the sentence above it claimed both. 45.81 is the
top tenth of eroding shoreline by length with loss as rate times width, which is what the prose
describes, and it makes "one tenth of the eroding shoreline" literally true where the old method
made it 8.23%. "Nearly half" holds, as it did at 41.22 and 43.44, and reads truer at 45.81.

Changed in the page, one instance, and in `CLAIMS.md`. Method of record is in `CLAIMS.md` and
regenerates with `scripts/nccf-concentration.mjs`. The supergraphic was measured at 390 and 1440:
no overflow, because `.sgnum` is sized by container query against the column rather than guessed.

**The interactive was not touched, and the gated question is answered.** The pass-2 map bands by
**rate threshold**, not by contribution quartile. It is five merged paths, `r0` through `r4`, cut
at 1, 2, 5 and 10 ft/yr, and the legend reads "shoreline retreat, feet per year, under 1 ... over
10". 43.44 never appeared inside the interactive and was not an input to anything there, so the
figure change leaves the banding untouched and no render-diff run was needed.

The 2026-09-02 note claiming the map "landed on 43.44% independently" describes a one-off
validation over 780 aggregated stretches, not the banding. The 30.69 to 32.33 figure from the
2026-09-18 method table is not comparable to that check either: it binned by sequential position,
where the check resampled every 0.75 map units and banded each run by median rate. Neither number
has anything to do with how the map draws.

**Flagged, not changed: the lead-in now disagrees with the figure.** Beat 5 still reads "Rank
every eroding spot from fastest to slowest, and the worst tenth of them accounts for this," which
describes the old count method. Under 45.81 the cut is the worst tenth of the shoreline, which is
the worst 12.1% of the spots. The caption is now right and the lead-in is now wrong. Rewriting
page copy was outside the task.

**Also stale:** `nccf-figdata.json`, outside the repo, still holds the equal-weight decile curve
starting 43.44. Nothing on the page reads it at runtime.

### Three copy corrections, all Nick's, applied verbatim

**Beat 5, the county clause.** "Dare County, which takes in much of the Outer Banks" pointed
readers at ocean beaches that were never measured. The method only works on marsh and the analysis
ran inside a buffer on an existing marsh dataset. Now "on the sound side of the Outer Banks."

**Beat 4, the Natrx Assess paragraph.** The old line gave rate calculation to machine learning,
which is wrong. The model classifies land from water; the rates come from established shoreline
change methods. The replacement separates the two jobs. The glossary link on the first mention is
preserved, per the editorial chrome rule.

**Beat 6, one sentence deleted.** It described optimized design that was not in this engagement.
The designs delivered here were rock baselines for CPRG comparison. The rest of the paragraph is
intact and still closes on the permit-ceiling point.

### SASMI

Beat 7's first and only mention is now "the South Atlantic Salt Marsh Initiative (SASMI)". There
were no subsequent mentions to convert.

### Verification

Beats 4, 5, 6 and 7 rendered at 390 and 1440. Every changed line reads in place with no overflow
and no clipping. Reveal order is identical before and after in all four beats at both widths, with
the same target counts, since every change was in place rather than structural.

**A stale-server catch worth recording.** The first verification of the three copy corrections
reported all three missing. The edits were correct; a plain `pkill` had not taken and the route
was still serving the fragment it read at module load. Killed with `-9`, confirmed no `next`
process remained, restarted, re-checked. This is the trap the handoff warns about and it does
catch you.

### Open

Checked 2026-09-20.

1. **2,900 miles, blocked on Nick.** The page runs it in Beat 1, Beat 4, Beat 5 and the coast band
   caption. Nick says 2,500. Our data supports neither and caps at 1,550.8. Needs him to say what
   his figure counts before anything on the page changes.
2. **Beat 5's lead-in contradicts the new figure.** "The worst tenth of them" describes the
   replaced method. Editorial call.
3. **The zone count is a property of our rendering.** `CLAIMS.md` carries it as PENDING with the
   method note. The miles and the 1.96% are the defensible forms.
4. **`nccf-figdata.json` holds the superseded decile curve.** Outside the repo, not read at
   runtime, but it should be regenerated before anyone quotes it.
5. **The Jacob interview's -15 ft/yr.** Investigated 2026-09-18 and wrong, but the file sits
   outside this repo at `NCCF x Natrx/files/`, so a repo-only grep still reports it fixed.
6. **Ghost forest photograph permission.** `OPEN-QUESTIONS.md` line 186. Asked of Jacob, not
   answered.
7. **Carried forward, unverifiable from the repo:** Nick's bundle, the Montefiore gate, and the
   launch date.
8. **noindex comes out at launch.** One line in `route.ts`, with the condition in the comment
   above it.
9. **Insync and `.git`.** The debris is swept, the cause is not.

---

## Session 10, 2026-09-21

The session 9 brief arrived again alongside this one. It was checked against the repo and the
live page before anything else: all five of its commits were on `main`, in sync with origin, and
every change served on nccf.natrx.report. Nothing in it was redone.

### 2,500 miles, on the CTO's written confirmation

**Source: Nick, in writing, 2026-09-20.** The original 2,900 included ponds, the interior marsh
water bodies. He removed them and amended the figure to 2,500 for exterior marsh only. That answers
the question session 9 left open, which was what his number counts.

**Changed in eight places on the page, not the four the brief listed:** Beat 1, Beat 3, Beat 4 four
times including the legend's "out of 2,900", Beat 5, and the coast band caption. Also the share
description in `route.ts`, which carried 2,900 into every link preview. Nothing else on the page
moved; the legend's 17 miles is data-derived and stays over the new denominator. In `CLAIMS.md` the
claim rows moved to 2,500, and the register's note that the project figure is "roughly a quarter" of
the state's 12,000 miles became "roughly a fifth", since that ratio moved with it.

**The data test did not resolve.** The brief branched on whether the layers sum to roughly 2,500,
so the public layers are already exterior-only, or roughly 2,900, so they still carry the pond
transects. They sum to neither: 1,550.8 miles by `rect_width`, 1,724.6 to 1,795.9 as a polyline.

**Pond transects cannot be identified in the layers.** No attribute marks them and no layer is
named for them. Geometrically, 2,072 of 3,430 transect runs close into rings, holding 39.9% of
transects with geometry and 35.2% of `rect_width`. A ring is what a pond looks like, and also what a
marsh island looks like, and 35 to 40% is far more than ponds alone could be at 400 of 2,900 miles.
Telling them apart needs to know which side of the ring is water. The mirror stores transect origin
points only, with no line and no direction, and the only land reference in the repo resolves at a
median 1,366 feet against rings a median 131 feet across.

**So it is unknown whether the page's statistics include pond shoreline, and nothing was
recomputed.** The brief's old against new table depends on identifying the pond set. Settling it
needs Nick to say whether the transect analysis ever ran on the ponds, or the original transect line
geometry from ArcGIS. If the ponds were never transected, the statistics are already exterior-only
and nothing moves.

### The Beat 4 pull quote was never a quote

Under Nick's name the page read: *"The methodology is public. The photographs are free. The hard
part is running the same process 39 times without it drifting."* It came from
`SYNTHESIS-2026-07-22.md` line 64, where it is unquoted prose summarising his framing. Somewhere on
the way to the page it gained quotation marks, an attribution and a word he never used. "Drifting"
is nowhere in the source and he does not recognise it.

**Replaced with his words from the June 17 2026 call at [07:31]:** *"What's impressive about this
is all the analysis was done at one meter resolution."* Checked against `transcript.md` and against
the raw Plaud recording, which agree word for word. It sits directly after the paragraph on
one-meter pixels, so it now reinforces the argument around it.

**The paragraph after the quote has nothing in quotation marks**, so nothing in it needed holding to
a transcript.

**The rule, now in `EDITORIAL.md`: no line goes in quotation marks under a name unless it can be
traced to a transcript.**

**The rule applied to Jacob Boyd's four quotes**, against the raw recording of his 2026-08-17
interview. All four trace, and every word on the page is one he said, in order. They are
clean-verbatim edits, though, and two drop his hedges: Beat 7 loses "kind of" twice, and Beat 6
loses "I think" and the object "some living shorelines and stuff", which widens what he claimed.
Not changed. Tabulated with timestamps in `EDITORIAL.md`.

**Plaud gotcha:** `transcript.md` gives the June recording ID without its `of_` prefix, and that
form returns 404. The real ID is `of_4cbeb1e4408fc2b8d4a2977e36b931be`.

### The two-pass transition

"The work runs in two passes" followed the Natrx Assess paragraph, so "the work" read as the
shoreline change analysis. The first pass was a separate, earlier change analysis. Now "The project
ran in two passes, and the reason is that the coast is not a simple line." The rest of the
paragraph is as it was.

### Verification

Beats 1 to 5 and the interactive rendered at 390 and 1440. Every changed line is visible, with no
overflow and no clipping. Reveal order is identical to the start of the session in all five beats at
both widths, same target counts, since every change was in place. The interactive drives through all
three stops with no page errors. Each check ran against a server killed with `-9` and restarted.

### Open

Checked 2026-09-21.

1. **Whether the statistics include pond shoreline.** Unknown; see above. Needs Nick or the ArcGIS
   line geometry. One sentence depends on it: "about 93,000 fixed points along those 2,500 miles."
2. **Jacob's quotes: does the rule allow clean verbatim?** Two drop his hedges and one also drops
   what was built. Any change to his words should go past him, since he was promised review.
3. **Beat 4, the paragraph after the pull quote**, uses the banned construction: "it is not the
   modelling. It is having people who..."
4. **Beat 4, the two-pass paragraph.** The tense now shifts ("the project ran", then "the first pass
   is wide and quick"), and "the model looks at every pixel in a satellite image" follows a paragraph
   about a different model, so readers will take it for that one.
5. **Beat 5's lead-in contradicts 45.81.** "The worst tenth of them" describes the replaced count
   method.
6. **`scaffold-page.tsx` still says 2,900, three times.** Dead code: imported by nothing, and the
   tenant root is served by `route.ts`. It also carries the scrubbed "Vanishing Edge" title. Delete
   it, or at least stop it tripping future greps for 2,900.
7. **The zone count is a property of our rendering.** `CLAIMS.md` carries it as PENDING with the
   method note.
8. **`nccf-figdata.json` holds the superseded decile curve.** Outside the repo, not read at
   runtime.
9. **The Jacob interview's -15 ft/yr.** Wrong, but the file sits outside the repo at
   `NCCF x Natrx/files/`, so a repo-only grep reports it fixed.
10. **Ghost forest photograph permission.** `OPEN-QUESTIONS.md` line 186. Asked of Jacob, not
    answered.
11. **Carried forward, unverifiable from the repo:** Nick's bundle, the Montefiore gate, the launch
    date.
12. **noindex comes out at launch.** One line in `route.ts`.
13. **Insync and `.git`.** Debris swept, cause unchanged.

---

## Session 11, 2026-09-22

### The Nick paragraph, Beat 4

"which part of this was hard, and it is not the modelling. It is having people who" became "which
part of this was hard: having people who". It now reads as one sentence: *"Nick Brady, Natrx's chief
technology officer, is matter of fact about which part of this was hard: having people who can look
at an ambiguous photograph of a tidal flat and say whether they are looking at marsh or water."*

### The two-pass paragraph, Beat 4

Before: *"The project ran in two passes, and the reason is that the coast is not a simple line. It's
a maze of creeks, bays and marsh islands. Measuring all of that precisely is slow and expensive, so
the first pass is wide and quick, and the second is run only where more precision warrants the
additional cost. The model looks at every pixel in a satellite image and decides one thing about it:
marsh, or not marsh. Do that for one year, do it again for a later one, subtract one from the other,
and what is left is everywhere the marsh went away. It covers everything fast. It does not tell you
how fast any one place is moving."*

After: *"The project ran in two passes, and the reason is that the coast is not a simple line. It's
a maze of creeks, bays and marsh islands. Measuring all of that precisely is slow and expensive, so
the first pass was wide and quick, and the second was run only where more precision warranted the
additional cost. The first pass looked at every pixel in an image and decided one thing about it:
marsh, or not marsh. Do that for one year, do it again for a later one, subtract one from the other,
and what is left is everywhere the marsh went away. It covered everything fast. It did not tell you
how fast any one place is moving."*

**Tense.** What the project did is past; facts about the coast stay present, including "how fast
any one place is moving", since the coast still is. The imperative "Do that for one year..." was
left alone: it has no past tense without adding a subject, which would be rewording, and it
explains the technique rather than narrating what was done.

**"The model" became "The first pass"**, so it is not taken for the Natrx Assess classifier in the
paragraph before.

**"Satellite image" became "image", because the sources do not settle what the first pass used.**
The SOW names no imagery for the Phase II change analysis; Sentinel and Landsat appear only for the
Phase III carbon model and NAIP only for the erosion pass. The June 17 call names the years, 2016
and 2022, and both are NAIP years, but it names no dataset. SYNTHESIS line 47, "two different
analyses at two resolutions", leans satellite, but it paraphrases the July 22 interview, and the raw
recording names no dataset either. Nick does call the top-down approach "using satellite remote
sensing data" at [05:44], but at [15:51] he says "satellites collecting data" while explaining the
one-meter NAIP pass, which is aerial, so the word from him cannot confirm it.

### Jacob's hedges restored, Beat 6

Before: *"There are some sites where historically people have just built up to what the permit would
say, even though it may not actually call for that."*

After: *"There are some sites where I think historically people have just built some living
shorelines up to what the permit would say, even though it may not actually call for that."*

From the raw recording `of_19aae093faaec5ae25eaceed1f38346d`, [17:07] and [17:47]. Every word is
his, in his order; only "you know" twice and "and stuff" were removed from inside the quote. The
notes file had already dropped "I think", so the hedge came from the recording. The rule is in
`EDITORIAL.md`: filler and false starts may be removed; hedges and qualifiers may not. The Beat 7
quote was not touched.

### The dead scaffold, deleted

`src/app/projects/nccf/scaffold-page.tsx` is gone, with its three 2,900s. Nothing imported it or its
export `NccfPage`, and it could not be a route. tsc is clean and no 2,900 remains in `src`.

### Verification

Beats 4 and 6 rendered at 390 and 1440. Every changed line is visible with no overflow and no
clipping, and there are no page errors. Reveal order in both beats is identical to the start of the
session, with the same target counts.

### Later the same day

**Decision context, from the brief:** the CTO will not be consulted again. Where sources conflict, the
page uses the most neutral wording that stays accurate, and no new factual claim is introduced to
settle an ambiguity.

**The first pass's imagery is no longer named.** The interactive's step button "Satellite" is now
"Wide pass", and the label "Pass 1 · Satellite imagery" is now "Pass 1 · Wide pass". Note 1 lost
only the word: "Satellite pictures of the same marsh in two different years show where it turned
into open water, only" became "Pictures of the same marsh in two different years show where it
turned into open water, only." The glossary's Natrx Assess entry now "reads aerial photographs",
since the detailed pass is sourced to NAIP. The whole fragment was searched. Three satellite
mentions remain and are deliberate: Beat 1's "aerial and satellite imagery", which describes the
project as a whole, and two comparisons, the resolution paragraph's "publicly available satellite
imagery" and the glossary's "Freely available satellite imagery is not."

**The paragraph after the two-pass paragraph is in past tense.** "The second is narrow and exact"
became "was", and "the models trace" became "traced". "Measure the same line five times across a
decade and the shoreline's movement at that spot becomes a rate" stays present: it states how an
erosion rate is derived in general, and it is an imperative. The two paragraphs now narrate in one
tense.

**"I think" no longer splits in the Beat 6 quote.** A non-breaking space joins them. Measured at
1440, 1080, 768, 390 and 360: the two words share a line at every width.

**The dead components folder is deleted.** `src/app/projects/nccf/components/` lost its only
importer with the scaffold. Six files removed: BeatRail.tsx, Glossary.tsx, GlossaryTrigger.tsx,
Masthead.tsx, RevealObserver.tsx, Texture.tsx. Nothing imported any of them. tsc is clean, and the
root and `/login` still serve. The nccf project is now `data`, `layout.tsx`, `login`, `route.ts`
and `styles`.

**2,500 closed in `CLAIMS.md`.** Exterior marsh only, ponds removed, CTO written confirmation
2026-09-20, and this is shoreline length. The published transect widths sum to about 1,550 miles,
which measures transect footprint, so the two numbers are not expected to match. Page statistics
describe the published dataset of 93,418 points. The pond question closes by decision. The register
had called 2,500 "a footprint figure"; that word now belongs to the transect sum, and the section
says so.

**The quotation rule now has three tiers**, in `EDITORIAL.md`. Filler sounds and false starts may go
freely. Verbal tics such as "kind of" and "you know" may go only where the speaker approves the
tidied version. Hedges and qualifiers may not go. This moves "you know" out of the free tier, where
the rule of earlier the same day had put it.

**Jacob's review packet has four quotes, not one.** Beat 7 is the one named: verbatim at [10:12],
"So now we kind of have the shorelines, um, prioritized, so that's kind of step one done for a lot
of the project areas", against the page's "Now we have the shorelines prioritized. That's step one
done for a lot of the project areas." Applied as written, the amended rule also reaches Beat 6,
which dropped "you know" twice under the earlier rule; Beat 2's insurance quote, which drops "I
mean"; and Beat 2's ghost forest quote, which drops "like, you know", "basically" and "You know", and
also drops "Even" and "that" to make his fragment a sentence. All four are set out verbatim beside
the tidied versions in `EDITORIAL.md`. None was changed on the page.

**Verified.** Beats 1, 4 and 6 at 390 and 1440, every changed line visible with no overflow or
clipping. The interactive driven through all three stops, with "Wide pass" on one line on the step
button and the new label and note showing at stop 1. The glossary opened, with the Assess entry
reading "aerial photographs". Reveal order in Beats 1, 4 and 6 is identical to the start of this
session. No page errors.

### Later still, the same day

**The Natrx Assess glossary entry was not changed.** The brief supplied a replacement for its last
sentence with an instruction to stop if the rest of the entry already said any part of it. It does.
The entry reads: *"The analysis system Natrx built for this kind of work. It reads aerial photographs
to find where marsh is turning into water, then measures how fast a shoreline is moving, at one
meter. The models are trained on established coastal science rather than on imagery alone."* The
replacement's "A model reads each photograph" repeats "It reads aerial photographs"; its "marks what
is land and what is water" repeats "to find where marsh is turning into water"; its "The rates of
retreat come from" repeats "then measures how fast a shoreline is moving". Only two things in it are
new: that the rates come from established shoreline change methods, and that a person checks the
model where the imagery is ambiguous. No alternative was drafted.

**Three source files annotated, outside the repo.** A bracketed note was added on the line directly
after each, and nothing else was changed:

- `INTERVIEW-JACOB-2026-08-17.md`, after line 131: the -15 ft/yr figure is superseded, the note-writer
  quoted an older `CLAIMS.md`, the dataset peak is -45.91 ft/yr at transect 200, and Jacob did not say
  -15.
- `SYNTHESIS-2026-07-22.md`, after line 61: 2,500 miles, exterior marsh only, CTO written
  confirmation 2026-09-20.
- `SYNTHESIS-2026-07-22.md`, after line 64: the "methodology is public" summary is a paraphrase and
  must not go in quotation marks.

All three line numbers matched their content. Diffed against copies saved before editing: exactly
three lines added. These files are not in git and sync through Insync to the shared drive, so there
is no commit for this change and this entry is its record.

**Jacob's review packet is written**, at `docs/nccf/handoff/JACOB-REVIEW.md`, as source for the
email. His four quotes, each with where it appears, how it appears on the page, the verbatim from the
recording with timestamp, and the words removed. Then the Beat 4 line on the Federation's role and
the Beat 7 sentence on the public release, each as it appears. Checked programmatically: every
page passage matches the rendered page exactly, and for each quote the words that drop out between
the recording and the page equal the removed list.

**Verified.** The glossary opened at 390 and 1440: the Natrx Assess entry renders inside the drawer
with no clipping and no page errors. Its wording is unchanged, per the above.

### Last of the day

**The Natrx Assess glossary entry is rewritten in full.** The term label keeps its existing markup;
the definition now reads: *"The analysis system Natrx built for this kind of work. A model reads
one-meter aerial photographs and marks where marsh ends and water begins. Established shoreline
change methods turn those lines into rates of retreat, and a person checks the model wherever the
imagery is ambiguous."* It matches the Beat 4 correction: the model classifies, established methods
produce the rates, a person checks. The overstatement is gone, and nothing is said twice. Rendered at
390 and 1440, inside the drawer with no clipping and no page errors, served by a restarted dev
server.

**`SYNTHESIS-2026-07-22.md` line 47 is annotated**, with the same correction note used on line 61:
2,500 miles, exterior marsh only, CTO written confirmation 2026-09-20. Line 47 is a paragraph rather
than a list item, so the note is not indented. Diffed against a copy saved before editing: one line
added, none removed. Both "~2,900" mentions in the file now carry the note. Inserting the note moved
the later lines down by one, so the line that was 61 is now 62. Outside the repo, so this entry is
its record.

### Open

Checked 2026-09-22, last of the day.


1. **Send Jacob's review packet.** `docs/nccf/handoff/JACOB-REVIEW.md` is ready. If he declines a
   tidied quote, the page takes his verbatim words. The packet also asks him to confirm the
   Federation line in Beat 4 and the Beat 7 release timing, "this fall".

2. **Beat 5's lead-in contradicts 45.81.** "The worst tenth of them" describes the replaced count
   method.
3. **The Beat 6 quote ends before "in some of these areas".** A boundary choice; the scope is already
   carried by "some sites".
4. **The zone count is a property of our rendering.** `CLAIMS.md` carries it as PENDING.
5. **`nccf-figdata.json` holds the superseded decile curve.** Outside the repo, not read at runtime.
6. **Ghost forest photograph permission.** Asked of Jacob, not answered.
7. **Carried forward, unverifiable from the repo:** Nick's bundle, the Montefiore gate, the launch
   date.
8. **noindex comes out at launch.** One line in `route.ts`.
9. **Insync and `.git`.** Debris swept, cause unchanged.

**Closed since the last list:** the Natrx Assess glossary entry, rewritten; `SYNTHESIS-2026-07-22.md`
line 47, annotated. Earlier today: the Jacob interview's -15 ft/yr, annotated in the source file.


---

## Session 12, 2026-10-12: the Federation's 2026-10-08 round

Branch `nccf/feedback-2026-10-08`, three commits, not pushed.

### Twelve copy edits

All in `docs/nccf/reference/vanishing-edge-draft2.html`, applied as exact-substring replacements
with a uniqueness check on each, so nothing was reformatted and no inline payload was touched.
The file has sixteen lines over 2,000 characters carrying SVG, GeoJSON and base64; none of them
appear in the diff.

1. **The deck** now reads "Most of the coast in the study area is giving way at slower rates."
2. **Beat 2** glosses sunny-day flooding for an 11th-grade read: higher tides and more frequent
   flooding on clear days, and marshes and shorelines that are simply gone. The client's own
   phrase was "sunny day flooding"; the gloss is deliberate and should survive future passes.
3. **Beat 2** gains two sentences on marsh migration: where there is room the marsh moves inland,
   and along much of this coast roads, houses and other infrastructure are in the way.
4. **The insurance quote** adds tourism and local economies.
5. **Beat 3** now names bulkheads and riprap as the traditional methods and separates them from
   the nature-based options. The claim is the Federation’s own wording. See `CLAIMS.md`.
6. **Beat 4** credits the Federation's partners on the site selection.
7. **Beat 5's 90% claim** takes the same "in the study area" and "at slower rates" wording as the
   deck. The two must stay matched.
8. **Beat 6** lists four factors behind how much structure a site needs: wave energy, rate of
   retreat, elevation, water depth.
9. **The Beat 6 quote** reads "what the permit would allow" and ends "based on the site conditions."
10. **Beat 6** replaces "hard data" with "more robust data", and "arguing for it after the fact"
    with "identifying the needs after the fact, which requires more time and effort."
11. **The kicker quote** gains "My team is excited to move these projects forward."
12. **A new Boyd pull quote** on the wider salt marsh community, between the Hurricane Florence
    paragraph and the datasets paragraph, so the two closing quotes are not back to back. It uses
    the existing non-terminal `.closing.tight` pattern from Beat 6.

Every new phrase was grepped for exactly one occurrence, and every superseded phrase grepped to
zero. Em dashes and en dashes in the file: 0 and 0 before, 0 and 0 after.

### The EPA disclaimer

Required boilerplate for assistance agreement 3D25824, supplied by the client 2026-10-12. It runs
verbatim and cannot be reworded, re-broken, abbreviated or split. Recorded in `CLAIMS.md` as
REQUIRED and NON-EDITABLE, with its source.

It sits inside `<footer>` as a new sibling block immediately after the closing `</div>` of `.fbar`,
as `<div class="fdisc">`, carried as a single text node so no reflow can alter it. Diffed against an
independent transcription of the required text: verbatim match, 674 characters.

`.fdisc` is set as small print beside the `.fbar` rule: 10.5px, line-height 1.65,
`rgba(243,241,244,.45)`, max-width 95ch, padding `22px var(--gut) 30px`, and a 1px top hairline
matching `.fbar`'s `rgba(243,241,244,.16)`.

**The Contents-bar clearance moved.** Amendment 05 put `padding-bottom:calc(24px + 52px)` on
`footer .fbar` inside the 1080px query, to clear the fixed bar at page end. `.fdisc` is now the last
block in the footer, so the clearance moved onto it. The base is `.fdisc`'s own 30px rather than
`.fbar`'s 24px, so it reads `calc(30px + 52px)`; the 52px, which is the thing that matters, is
unchanged. A mobile `.fdisc` rule in the 640px query pins the horizontal padding to `var(--gut)`,
matching `.fbar`, and bumps line-height to 1.72. The horizontal padding was already matched, since
both rules use the same token.

**Verified in the browser**, dev server on `localhost:3000/?tenant=nccf` (the tenant resolves by
hostname, so `/projects/nccf` 404s by design and the `?tenant=` fallback is the dev address).

- **1440x900.** `.fdisc` padding `22px 72px 30px`, max-width 565px, eight lines, no horizontal
  overflow, footer flush with the document end, nothing clipped.
- **390x844.** `.fdisc` padding `22px 24px 82px`, line-height 18.06px, full width with a 24px inset,
  no horizontal overflow. The last line of text ends 36px above the top of the fixed Contents bar,
  so the clearance does its job. Document scroll height equals the footer's bottom, nothing clipped.
- No console errors at either width.

### Held, and declined

**The funding paragraph is untouched, and released.** The $421M and Atlantic Conservation Coalition
sentence was held through the copy round, then released unchanged the same day on Dylan's
instruction. The DNCR question in `OPEN-QUESTIONS.md` is closed and blocks nothing: both the
disclaimer and the funding paragraph are the client's own copy and stand on the client's authority.
Confirmed in the diff that no added or removed line touches that
paragraph.

**Two items declined in this round:** an Atlantic Conservation Coalition mention in the lede, and the
longer version of the closing quote.

### Carried

**`src/app/projects/nccf/route.ts` was not touched**, per the brief.

### Open

Everything on the session 11 list stands. **Nothing opened in this session is still open.**

**Closed same day:** the DNCR funding question, and the bulkhead and riprap claim. It was opened as needing an NCCF citation and
closed on Dylan’s instruction that copy supplied by the client stands on the client’s authority.
`CLAIMS.md` carries it as CONFIRMED (client-supplied) with the provenance recorded. The DNCR
question closed on the same instruction, with the funding paragraph released unchanged.

---

## Session 13, 2026-11-30: the public data page

A second NCCF page, separate from the story. Built on branch `nccf-data-page` and stopped at a
Vercel preview. Not merged. The story page was not touched.

### What was done

- **The page.** A public data page for the nccf tenant at `/data`.
  `src/app/projects/nccf/data/route.ts` serves `docs/nccf/reference/data-page.html` unchanged, the
  same way the story route serves its file. The page is noindex (header and meta tag) and linked
  from nowhere.
- **The downloads.** Three files at `/data/files/`, from `public/data/files/`: the GeoPackage, the
  zipped GeoJSON, and a CSV generated from the GeoPackage with nine columns and 77,138 rows. The
  report PDF row holds a disabled "Coming soon" button.
- **The map.** A static placeholder inside `#map-root`, with a working full screen toggle. The
  basemap, view and area controls are inert.
- **The one shared platform change.** The middleware matcher token `data` became `data/`. The bare
  path `/data` now reaches the tenant rewrite, and files inside `/data/` stay static. Side effects
  found in testing: on the gated demo tenant the bare `/data` now redirects to login where it used
  to 404, and on the apex host it now redirects where it used to 404. The story page and BOP were
  verified byte for byte unchanged against a build of main.
- **Review screenshots.** `docs/nccf/handoff/data-page/` holds the build beside the approved
  reference at 375, 768, 1280 and 1920, with a README listing the approved differences.

### What went wrong, and how it was solved

- The page was first built at another address, because the matcher excluded anything starting with
  `data`. It moved to `/data` once the matcher change was approved.
- Google Fonts sometimes serves a second set of font files with different metrics, which wrecks
  screenshot diffs. Record one set and replay it for both pages.
- Playwright's `locator.click()` hangs on `aria-disabled` controls. Use coordinates or `force`.
- A native select's text can sit 1px differently after it is laid out again at a fractional y. The
  page now settles the area select once on load.

### Watch for

- **The dataset is already public.** The repo is public, so the files were public as soon as the
  branch was pushed, while the licence line is still a placeholder.
- The data files are not noindex in production. Only the page is.
- Vercel serves the files with `content-disposition: inline`. The page's `download` attribute still
  saves them, but a file URL opened directly can display in the browser.
- Bracketed placeholders are waiting on NCCF: the licence, two contacts, the EPA acknowledgement
  and the report PDF size.
- The three handoff images `coast-points.svg`, `natrx-white.svg` and `acc-logo.png` under
  `public/images/nccf-data/` carry embedded content credentials, as delivered in the handoff folder.
- The source data has a site named `hyde_country_airport` (probably county) and 20,112 rows with
  empty `epr_ft_per_year` and `nsm_ft`.
- The last Production deployment is in Error and the live build is weeks old, so a merge ships
  everything since.
- Stale comments about the old `/data` exclusion remain in `src/app/projects/nccf/route.ts:22`,
  `docs/SESSION_HANDOFF.md` and `docs/nccf/DESIGN-DIRECTION.md`.

### The design polish round

- **Why it happened.** The owner looked at the preview and saw orphaned words and other design
  deficiencies. Earlier reviews had judged the build against the reference and treated the
  reference's own flaws as acceptable.
- **What changed.** Wrapping controls and non-breaking spaces throughout, so no word sits alone on a
  last line. The title block aligns to the top, with both logos on one row and the credit beneath.
  Stats run three across from 720px. Body line lengths are capped. The field table stacks up to
  1100px and sets names and descriptions on one baseline. Download rows have a two-column layout on
  tablets. The citation uses a true italic, and fallback font faces are sized to the web fonts.
  Hover states, fact labels at 11.5px and a fade on the phone nav were added. Nav jumps land 48px
  under the header. The map lands under the header with its controls visible, its controls form one
  block on phones, and the legend keeps its natural width from 401px.
- **The build now departs from the reference on purpose.** The diff images in
  `docs/nccf/handoff/data-page/` show intended differences, listed in the README there.
- **The lesson.** A design review must judge the page itself across the whole width range, with an
  orphan scan of every text block. Comparing with a reference is not enough.
- **Watch for.** Wrapping relies on `text-wrap` balance and pretty, with non-breaking spaces as the
  fallback. Everything was tested in Chromium only, so Safari, Firefox and a real iPhone still need
  a pass. Fallback font metrics were measured on macOS only.
- **A second round followed.** A second independent critique found more: names splitting across
  lines, a stub heading break, the legend cut off after the map jump, uneven stat labels and
  cramped in-between layouts. A function review of the first polish found two regressions it had
  introduced: the nav fade dimmed a fully visible link on large phones, and a no-wrap heading span
  overflowed under user text spacing at 320px. Both are fixed.
- **What the second round changed.** Place and organisation names stay whole. Section headings
  scale between 40 and 52px. Stat labels set in two lines at every width. The field table has two
  columns on tablets and stacks between 901 and 1199px. The four row buttons are one size. The
  phone nav fades on both edges and never over a fully visible link. The map is now as tall as the
  window below the header, between 600 and 960px, so the map and its legend fit under the header
  after the jump. The area menu draws its own arrow, and the map controls and legend align to the
  page gutter.
- **The second lesson.** Every polish round needs a fresh reviewer who has not seen the previous
  one. A fix that forbids wrapping must be tested under enlarged text spacing.
- **Watch for, second round.** On phones with browser bars showing, the map's 600px minimum height
  can still cut the legend's bottom edge after the jump. Lowering the minimum on phones is an open
  call for the owner.
- **A third, small round.** A third independent critique found the page close and left five small
  items, now built: title buttons full width on narrow phones, the "How to use" rules aligned
  across columns, the field table stacked up to 1287px, and map controls and legend on the content
  column's edges at every width. The fifth, a small arrow cue beside the phone nav when links are
  hidden, was added here and then removed in the fourth round.
- **Function review of the second round.** It passed 22 of 22 and noted that stat numerals could
  break mid-number under enlarged text spacing. Numerals now never break, and a small script steps
  their size down only when a reader's text spacing makes one wider than its column.
- **Watch for, third round.** The map's height follows the window, so captures taken at a
  different window height than the one being compared will show a different map height. Fix the
  viewport before comparing. A test agent ended the session by killing a parent process, so stop
  servers only by the PID recorded at launch.
- **A fourth, very small round.** A fourth independent critique found the page clean apart from
  four small items, now built. The nav arrow cue added in the third round was removed because it
  read as fussy. The field table was simplified to three states, with no two-column layout on
  desktop. The title intro's rag was fixed between 1168 and 1327px. The citation box spans its
  column on tablets.

### Next step

Step 3, the live map, was built in the next session and is recorded below. After it: NCCF's
placeholders, then merge.

---

## Session 14, 2026-12-01: step 3, the live map

Same branch, `nccf-data-page`. Stopped at a Vercel preview again. Not merged.

### Step 2 closed

- The design was signed by a fifth independent critique with no must-fix items. The function
  review passed 18 of 18.
- One optical fix followed the sign-off: the three stat numerals now sit with their ink on the
  column edge.

### What step 3 built

- **The live map.** A Mapbox GL map inside `#map-root`, in place of the static placeholder.
- **Lazy start.** Nothing loads until the visitor gives a sign near the map, or uses a map control,
  the "Map" link or "Explore the map". A Mapbox map load is billed when the map initialises, so a
  visitor who never reaches the map costs nothing.
- **Basemaps.** Satellite and Street. Street is Mapbox's pale `light-v11` style.
- **Points.** All 77,138 points in one layer, coloured by rate in the legend's five bins.
- **Popup.** A click or tap opens the nearest point's area name, rate, net movement and trend
  consistency.
- **Controls.** The area menu, filled at run time. 2D and 3D, described under "3D view" below.
  Zoom buttons. Gestures are cooperative outside full screen, so the map does not trap page
  scrolling.
- **Fallback.** The static image and the disabled controls stay when there is no token, no WebGL,
  a failed load or no JavaScript.

### Files

- `public/data/map/points.geojson`: all 77,138 points. Coordinates at 5 decimals. Properties are
  `a` site id, `b` colour bin from the unrounded source value, `r` rate rounded once to 1 decimal,
  `q` R squared at 2 decimals, and `n` net movement at 1 decimal, absent where the source is null.
- `public/data/map/areas.json`: the 39 areas, each with an id, a name and a bounding box.
- `public/data/map/vendor/`: Mapbox GL JS 3.23.1, served from the site's own origin, with its
  licence.
- `src/app/projects/nccf/data/route.ts`: replaces the token placeholder in the page from
  `NEXT_PUBLIC_MAPBOX_TOKEN`. It reads the variable at run time, by a form the bundler does not
  inline, so a changed value takes effect without a rebuild. Proved with dummy values: a build made
  with one value served the value set when the server started, and an empty attribute when the
  variable was missing or did not start with `pk.`.

### Watch for

- **Production very likely does have a value for `NEXT_PUBLIC_MAPBOX_TOKEN`.** The live BOP bundle
  carries a working token, so the map would go live in production on merge.
- The token is public and currently unrestricted by URL.
- Mapbox adds third-party requests to `api.mapbox.com` and `events.mapbox.com`, and writes three
  `mapbox.eventData` keys to localStorage.
- Each popup rate is rounded once from the source, and each colour comes from the unrounded source
  value. So 2,797 points (3.6%) just past a legend boundary show the boundary figure itself. That
  is expected.
- Area names are the data's own slugs in title case and need the owner's review.
- On a slow 4G phone the map takes about 12 seconds to go live, almost all of it the points file,
  which is about 0.83 MB gzip and about 0.9 MB brotli. A columnar file of about 0.43 MB would
  roughly halve that.
- Everything was tested in Chromium with software WebGL only. Safari, Firefox, real phones and a
  real GPU still need a pass.
- Headless tests need software WebGL flags, or the page correctly falls back to the static image.
- Mapbox's library writes the token into its own "Improve this map" link in the live DOM. Test
  scripts must redact it before logging the map's DOM, links or request addresses.
- The Mapbox account behind the token is not a Natrx-named account. The owner needs to confirm
  where map loads bill.
- The map starts only on a sign from the visitor: a scroll, wheel, touch or key press near the map,
  the pointer moving over it, focus, a map control or a link to the map. An idle load makes no
  Mapbox request at any window size.
- A start no longer fails on a single tile, glyph or sprite error. A start that has not finished
  after 90 seconds is abandoned.

- The source data's `rect_width` is in metres for site ids 252 to 254 and in feet for the other 36,
  with nothing in the file saying so. `nsm_ft` and `epr_ft_per_year` are null for all of
  `north_river` and `core_sound`. `hoop_pole` spans about 8 years. These are questions for the
  analyst, and they affect the public downloads.
- The page switches off the library's one-finger tap zoom through its internal handler table, which
  a library update could change. The lines check that each handler exists before using it.
- The story page at `/` still quotes figures from the superseded data with ponds: a headline of
  45.81% against this page's 44%, and "about 93,000" points. An audit lists them for the owner. The
  story was not changed.
- Found while testing the 3D build and not yet fixed: in 3D at zoom 16 and closer, the view eases
  back towards the nearest hexagon's centre after every move, so points far from a centre cannot be
  reached there. They can in 2D. And "Show the whole coast" in 3D frames the coast more tightly
  after an area has been chosen, or after a return from 2D, than on the first press of 3D. In the
  tighter view the tallest columns run under the zoom buttons.

### The written brief

- The analyst's brief for this page lives in Natrx's Notion as "Hosted Erosion Data Brief". It was
  not in the repo or the handoff folder when the map was built.
- The page and the 2D map match it. The 3D view did not, and was rebuilt.
- The brief asks for MapLibre with a free satellite source, analyst-supplied vector tiles and a
  hexagon file. This build uses Mapbox GL and loads the points directly, which the brief's
  "MapLibre or similar" allows. Moving stack is an open call for the owner.

### 3D view

- Hexagon columns, as the brief describes: each column's height is proportional to the land lost
  in its cell. They are drawn with Mapbox's fill-extrusion layer from precomputed H3 resolution 7
  polygons.
- Columns show below zoom 10.5 and the coloured points above it. The legend then reads "Column
  height = land lost, 2012 to 2022".
- The 3D control is hidden under 760px, where the map is 2D only.
- The hexagon files are loaded on first use.

### Provisional hexagon data

- `public/data/map/hex-r7.geojson` and `hex-meta.json` were computed here from the source data.
  Land lost is each eroding point's rate times 10 years times the shoreline it stands for. Gains
  are not subtracted. The total is about 2,728 acres.
- It must be replaced by the analyst's own file before launch. `hex-meta.json` is marked
  provisional. It also describes a resolution 6 file, which the page does not use and is not
  shipped.

### Review round 1

Three independent reviews of the first live map preview: safety 14 of 18 with four narrow fails,
design not signed with six must-fix items, function 19 of 22. The main findings, all fixed:

- Double rounding in the popup. Figures are now rounded once from the source.
- The opening view overstated loss through draw order. Points now draw in file order.
- The map started unprompted on tall windows.
- The attribution was collapsed on wide maps. It is now full above 640px and compact below.
- The legend covered the data on phones. Under 760px it is now a button with five dots.
- Tablet framing.
- Points sat under roads on the street basemap, which is now a pale basemap with a soft underlay.
- The library's default gesture hints. The hint is now a small chip.
- One failed request abandoned the map.
- There was no way back to the whole coast. There is now a "Show the whole coast" button, with
  camera bounds and a minimum zoom.

### Review round 2

- Design was not signed, with three must-fix items: the static image overstating loss, its
  framing, and the phone legend changing width.
- Function passed 18 of 22: the legend button reset the camera on phones, fast flicks zoomed the
  map under emulated touch, and there were two text-spacing overlaps.
- All are addressed. The static coast image was regenerated from the final points.

### Next step

A third review round on the new preview, the analyst's files and answers, the owner's calls, then
merge.

---

## Session 15, 2026-12-01: map pass, owner's notes, main merged

Same branch, `nccf-data-page`. Stopped at a Vercel preview, as a draft for the analyst to review.
Not merged into main.

### What went in

- **Map pass.** Fixes to the 3D view, and columns coloured by erosion intensity. The hexagon file
  and `hex-meta.json` were regenerated with the intensity property `m`.
- **The owner's notes.** The EPA disclaimer in place of its placeholder. Real contacts with mail
  links. Three partner logos, with a new `natrx-green.svg`. "produced by Natrx for" in the intro.
- **Main merged into the branch.** Main had moved to `cf6a3ea` with two story page releases. The
  merge had no conflicts. The story file and `CLAIMS.md` on the branch are byte for byte the same
  as main, and the branch still differs from main only in data page paths and the one middleware
  matcher change.

### What went wrong, and how it was solved

- A builder session was cut off by a login timeout. It was resumed and finished.
- The "Show the whole coast" bug in 3D shipped in `bb6f774`: the view was framed more tightly
  after an area had been chosen, and the tallest columns ran under the zoom buttons. It is fixed in
  this pass.

### Watch for

- Safari, Firefox and real phones are still untested. Everything was checked in Chromium with
  software WebGL.
- The land-lost recipe behind the hexagon columns is provisional and awaits the analyst.
- The intro at 320px.
- Two placeholders remain on the page: the licence and the report PDF size.

### Next step

The analyst's review of the preview.

## Session 16, 2026-12-02: draft sent to Nick

**Where the project lies.** The data page draft is with Nick Brady for review. Dylan sent it on 2026-12-02. Nothing moves on the data page until his answers come back. The data page is not merged and not live. Production `nccf.natrx.report/data` still returns 404.

- Branch `nccf-data-page`, HEAD `1217fa4`, pushed. No PR.
- Current preview: https://bop-dj9s35oj9-dylan-natrx.vercel.app/data?tenant=nccf
- Story page: live on main (`cf6a3ea`), unchanged this session. The press release is out and is not to be changed.

### What was done and why

- **Natrx logo in the partner row.** Swapped the teal logo with tagline for the official teal logo with the orange dot and no tagline, because the tagline could not be read at that size. Dylan's call. The brand folder has no SVG of that version, so the official `Logo no line/Natrx-Logo.png` (972 x 180) is used untouched as `public/images/nccf-data/natrx-logo.png`. `natrx-green.svg` is removed. The row now stops 24px short of the column edge when the three logos sit in one line.
- **Header stays "NCCF x NATRX".** Dylan's call. Nick's brief puts Natrx in the credits only. Left for Nick to raise if it matters to him.
- **A fresh reviewer checked the new preview** at six widths and compared it with the last one: ready, only the logo row changed, logo file byte-identical to the official source.
- **Review document for Nick.** Rewritten in the passive ("what was done", no we, us or our) and trimmed so each item states the situation and the ask. Two forms, same content:
  - Claude doc: https://claude.ai/artifact/H6n6nhMD3BdB6x2U9jAGuG
  - Two-page Natrx-styled PDF, the one Dylan sent. It and its HTML source are in the Marketing shared drive: `_natrx.report-pages/NCCF x Natrx/_data-page-handoff/nick-review-pdf/`. Styled from `Natrx Design System 2` (Inter, JetBrains Mono labels, Deep Water, Shoreline, oyster rules). To re-render, print the HTML to PDF with headless Chrome.

### What Nick was asked

Part one, a yes or his own file for each: CSV download, map points (one GeoJSON, no tiles), 3D hexagon recipe (H3 res 7, 401 cells, rate x 10 years x `rect_width`, eroding points only, about 2,728 acres), column colour by erosion rate, the 39 area names, the five legend classes.

Part two, seven open questions:
1. `rect_width` is in metres in three areas and feet in 36. Is converting to feet right, and should `rect_width` and `source_file` be fixed or dropped from the public downloads?
2. Hyde does not stand out in 3D. Should it, and by what measure?
3. North River and Core Sound have blank `epr_ft_per_year` and `nsm_ft` (20,112 rows). Expected?
4. Hoop Pole covers about 8 years, not 10. Different imagery dates, and should the page say so?
5. The 44%: fastest tenth of eroding shoreline (44.4 to 44.6%) or of all shoreline (47%)?
6. 2,500 miles and 50 metre intervals: which basis, given widths average 36 metres and total about 1,700 miles?
7. 157 duplicate pairs: leave or remove?

### What to watch for

- **Accounts on the Mac mini.** `gh` and the Vercel CLI default to `dylan-monday`. Pushes to this repo need the `dylan-natrx` credential. Switch before starting the next Natrx session.
- **Previews build on push.** Vercel builds a preview for each push to this branch, so a separate CLI deploy is not needed.
- **Not tested:** Safari, Firefox, real phones. Everything ran in Chrome with touch emulation.
- **Hexagon data is marked provisional** (`hex-meta.json`) until Nick confirms the recipe.

### Next step

When Nick replies:
1. Apply his answers: his files or the confirmed recipe, units, the blanks line, duplicates, the 44% and miles wording, a few words explaining the 3D colour.
2. Small polish list in `CALLS-FOR-DYLAN.md` (item 52), and "click" versus "tap" on phones.
3. Test Safari, Firefox and a real phone.
4. NCCF fills the two placeholders left on the page: the licence and the report PDF size. NCCF signs off.
5. Only then, on Dylan's word: merge and go live. The CSV URL is permanent once live.

## Session 16, later on 2026-12-02: 3D key, and one open item

### What was done and why

- **3D key has a second line.** Dylan could not tell what column brightness meant. The key now reads "Column height = land lost, 2012 to 2022" and "Brighter column = shore eroding faster", with a three-step swatch (`#C8644F`, `#DC553D`, `#FF3A1C`). Commits `0e93b39` and `962ee27`. This closes item 51 in `CALLS-FOR-DYLAN.md`, unless Nick objects to the color reading.
- **Link that always shows the latest build:** https://bop-git-nccf-data-page-dylan-natrx.vercel.app/data?tenant=nccf. The link in Nick's PDF and Claude doc (`bop-dj9s35oj9`) is a frozen snapshot from before the key change. Dylan has a short note to send Nick with the new link; whether he sent it is not recorded here.

### What went wrong, and how it was solved

- The first key wording used "colour" and did not say which way brightness runs. The page is in American English. The fresh reviewer caught both, and the middle swatch chip being too close to its neighbor. Fixed in `962ee27`. Use American spelling on the page.
- The second pass (wording and swatch only) was checked on the deployed page by the orchestrator, not by a second fresh reviewer.

### Open item, to decide with Nick's comments

- **In 3D, zooming in looks like a switch back to 2D.** Columns give way to points at zoom 10, and choosing an area from the dropdown always lands past that. The camera stays tilted and the 3D button stays on, but nothing tells the visitor why the columns went. Dylan read it as a possible glitch. Options: leave it; add a short line to the 3D key when the columns drop out, such as "Zoom out for columns" (recommended); keep columns at every zoom (not advised, they hide the points). Not built. Item 55 in `CALLS-FOR-DYLAN.md`.

### Next step

Unchanged from above, plus: decide the open item with Nick's comments, and if Nick is using the latest link, point the Claude doc and the PDF source at it and re-render the PDF.

## Session 17, 2026-12-03: Nick's review applied

**Where the project lies.** Nick Brady replied on 2026-12-03 (email saved as `_assets/nicksnotes.pdf` in the Marketing shared drive folder). His changes are built on `nccf-data-page` and pushed. Not merged, not live.

### What was done and why

- **The count of analysis areas is gone** from the first stat and from the strip under About the data. Nick: the number is internal and arbitrary.
- **Area names are off the page.** The popup heading is now "Shoreline point". The "Zoom to an analysis area" menu is removed, with all its script. `public/data/map/areas.json` is deleted and the site id `a` is stripped from `points.geojson`. The `site` and `site_id` fields stay in the downloads and in the field table; Nick asked only for names off the page.
- **"How to use this data":** Nick's stronger sea-level wording, and a fifth bullet, "Built for natural marsh shorelines", placed fourth so the pointer to the report still closes the list. The grid is three rows from 752px.
- **Legend:** "Eroding faster than 4 ft/yr" in place of "Faster than -4".
- **CSV dropped** (Nick's note, confirmed by Dylan). Intro reads "two formats". The file is deleted.
- **`rect_width` and `source_file` dropped from both downloads**, at Nick's request. The GeoPackage was edited in place with SQLite (`ALTER TABLE ... DROP COLUMN`, then `VACUUM`); the GeoJSON by removing the two properties from each line. All 77,138 rows compared equal to the originals on every remaining field, geometry included. Sizes on the page: 11 MB, and 4.6 MB (25 MB unzipped). Originals are in the shared drive under `_final-data/`.
- **Hexagons confirmed.** `hex-meta.json` is no longer marked provisional and no longer carries the 2,728 acre total, which Nick wants kept off the page.
- **"Zoom back to 3D" button** (Dylan). In 3D, once the view is close enough that columns have given way to points, the button appears beside the 2D and 3D switch and zooms back out over the same place. Columns still turn to points on zooming in; that stays.
- **Not done, on Dylan's word:** no line about North River and Core Sound. The popup already leaves "Net movement" out where the source is blank. Hoop Pole, Hyde, the 44%, 2,500 miles and the duplicates need no change.

### What went wrong, and how it was solved

- GDAL is not installed on the Mac mini. A GeoPackage is an SQLite file, so the columns were dropped with Python's `sqlite3`. The table's spatial index triggers call `ST_IsEmpty` and friends, which plain SQLite lacks; registering stand-in functions for the session lets `ALTER TABLE` run. The triggers and index are untouched.
- The token in the shared drive's `.env.local` ends with a literal `\n` inside its quotes, so the route rejects it and the map stays static. Strip it when starting a local server.

### Watch for

- The CSV, `areas.json` and the two dropped fields remain in the public repo's history and on older preview deployments. Production never served them.
- The GeoPackage was verified with SQLite only. Open it once in QGIS before launch.
- `fit()` still has a branch for a chosen area in 3D that nothing calls now.
- Still untested: Safari, Firefox, real phones.

### Next step

Dylan sends Nick the latest link. Then NCCF's two placeholders (license, report PDF size), browser pass, NCCF sign-off, and merge on Dylan's word.

## Session 17, later on 2026-12-03: the data page is live

- **Live at https://nccf.natrx.report/data**, on Dylan's word, so Jacob and others have one place to review and approve it. PR #6 merged `nccf-data-page` into main.
- **Not findable:** noindex by header and meta tag, and nothing links to it. The story page does not link to it yet; that link is the launch step.
- **Before the merge:** a fresh reviewer passed all ten checks on the preview. One wrap fix to the first "How to use" bullet followed (`d76a9d1`).
- **Checked in production:** the page returns 200 with the noindex header, the map token is present, both downloads return 200 at 11,419,648 and 4,610,694 bytes, the CSV and `areas.json` return 404. The story page is byte for byte the same as before the merge, and BOP is the same size.
- **The download URLs are now permanent:**
  - `/data/files/nc_sca_1m_2012-2022_marsh_edge.gpkg`
  - `/data/files/nc_sca_1m_2012-2022_marsh_edge_geojson.zip`
- **Watch for:** the license line and the report PDF size are still bracketed placeholders on the live page. The data files themselves are not noindex. Safari, Firefox and real phones are untested. The Mapbox questions (whose account, unrestricted token) now apply to a live page.
- **Next step:** NCCF review and sign-off, their two placeholders, the report PDF, a browser pass, then the link from the story page.

### Everything decided on 2026-12-03, in one place

From Nick Brady's review:
- Remove the count of analysis areas and the area names from the page, and the area menu.
- His wording for the sea-level bullet, and a fifth bullet on natural marsh shorelines.
- Legend: "Eroding faster than 4 ft/yr". The five legend classes are final.
- Drop `rect_width` and `source_file` from the public downloads. His metre and feet reading was confirmed.
- Map points stay as one GeoJSON file, no tiles.
- The hexagon recipe is right. Keep the 2,728 acre total off the page. Column color by rate is a fair reading.
- Hyde not standing out is fine. Hoop Pole: ignore. The 44% is the fastest tenth of eroding points. Keep "about 2,500 miles" (the merged 2022 shoreline is 2,487 miles) and "about 50-meter intervals". Leave the duplicates.

From Dylan:
- Remove the CSV.
- No line about North River and Core Sound. The popup must not show an empty "Net movement", and it does not.
- Columns keep turning to points on zooming in. Add "Zoom back to 3D".
- Go live at `/data`, unlinked, so Jacob and others can review and approve.
- A note to Jacob Boyd is drafted and waits until Nick is ready to share the page. It is in the Marketing shared drive: `_natrx.report-pages/NCCF x Natrx/_data-page-handoff/NOTE-TO-JACOB-draft.md`.

The standing rules that follow from these are in the repo's `CLAUDE.md`, under "NCCF data page".

### 2026-12-03, end of day: note sent to Jacob

- Nick cleared the page to share. Dylan sent the note to Jacob Boyd on 2026-12-03 with the live link. It asks NCCF for the license, a check of the citation, contacts and EPA line, and approval of the name and logo use.
- **Correction:** the final report PDF comes from Nick, not NCCF (Dylan's read). Earlier entries that list the report PDF and its size among NCCF's placeholders are wrong on that point. The ask to Jacob for it was cut from the note.
- **Waiting on NCCF:** sign-off and the license.
- **Waiting on Nick:** the report PDF cleared for public release, confirmation that its title on the page is right, and one look at the new GeoPackage in QGIS.

## Session 18, 2026-12-16: the map starts ahead of the visitor

**Where the project lies.** PR #10 (`nccf-map-early-load`) changes when the live map on `/data` starts. Merged to main on Dylan's word the same day.

### What was done and why

- **The map no longer waits for the visitor.** Dylan: it took about a second to appear after scrolling into view. Once the page has loaded and painted, it starts when the map is within a screen and a half of the window or when the page falls idle, whichever comes first. Measured on the preview: live about a second after navigation with no input, and no map request before first paint, in Chrome and Playwright's WebKit at 375 and 1280.
- **It still waits for a sign from the visitor** in a hidden tab, with Save-Data on, or on a 2G connection. A start the visitor did not ask for is not announced to screen readers.
- **The hand-off needed no change.** The still image covers until the map's first idle frame, then a 0.3 second cross-fade. Still and map agree within 0.1px.
- **This reverses "the map waits for the visitor"** (item 19 in `CALLS-FOR-DYLAN.md`). Each page view is now a Mapbox map load. Dylan was told and approved.
- **The area menu stays off.** Dylan asked to restore "Zoom to an analysis area", learned it was Nick's request to remove it, and left it off. Nothing was built.

### What went wrong, and how it was solved

- A fresh reviewer passed the brief and found three edge-case defects, all fixed before the merge and re-run against the reviewer's own scripts:
  - The 90 second give-up timer ran in a hidden tab, where the map cannot draw, and left the map dead until reload. The timer now runs only while the page is showing (`bide`).
  - A live map the visitor had not yet seen was not refitted on resize or rotation. It is now fitted afresh while off screen and untouched by the visitor.
  - A resize between map creation and go-live put the still and the map up to 311px apart. The waiting map now follows the image wherever `frame()` places it, and `fence()` sets no camera limits until the map is live (limits set at an in-between zoom were clamping it).
- The first preview build failed in `next/font` on a Google Fonts fetch for the BOP layout. Unrelated to the change. A redeploy passed.
- The Vercel connector is not authorized for the `dylan-natrx` team. The Vercel CLI on the Mac mini works with `--scope dylan-natrx`.

### Watch for

- **Mapbox loads now track page views**, on the same account as BOP (50,000 a month free, then $5 per 1,000). Nobody has checked the account's current count. Every visitor also downloads about 2.5 MB for the map, where the page alone is about 0.2 MB.
- Safari and Firefox have no `navigator.connection`, so iPhone Low Data Mode is not respected.
- On a slow phone the map's start adds a few long tasks (50 to 90ms) just after load.
- The map is live on arrival, so a desktop wheel scroll over it shows the "Use Cmd + scroll to zoom" hint on the first pass.
- The three fixes were checked by the orchestrator with the reviewer's scripts, not by a second fresh reviewer.
- Hidden tabs and Save-Data were simulated. Real Safari and real phones are still untested.

### Next step

Unchanged: NCCF sign-off and the license, the report PDF from Nick, a pass in real Safari and on a phone, then the link from the story page. Check the Mapbox account's monthly load count before that link goes in.

## Session 19, 2026-12-16: the data page as a portable package for NCCF

**Where the project lies.** On a call today NCCF (Jacob Boyd, April Hall) said they will host the data page on their own web server, restyle it, host the downloads on ArcGIS Online, add the report PDF, and send their changes before going live. Branch `nccf-handoff-package` (not merged, nothing deployed) holds a script that exports the live `/data` page as a standalone folder and zip. The live page, the story page and shared code are untouched.

### What was done and why

- **`scripts/nccf-handoff/build.mjs`** builds the package from `docs/nccf/reference/data-page.html` and `public/`, which it never edits. One command, in `scripts/nccf-handoff/README-FOR-NATRX.md`. Every transform asserts its match count and stops the build if the source has drifted.
- **The package** is in the Marketing shared drive: `_natrx.report-pages/NCCF x Natrx/_nccf-handoff-package/` (folder `nccf-shoreline-data-page/` and the zip, 10.9 MB, 16 files, 28 MB unzipped). Zip sha256 starts `7b295c93`.
- **No Mapbox key ships.** The page has one CONFIG block at the top: `mapboxKey: 'PASTE_YOUR_MAPBOX_KEY_HERE'`, the two download links, the report PDF link and the story link. Without a key the map area shows the still image under a "Map setup needed" notice. A broken CONFIG block shows "Page settings need a fix" and the Download buttons grey out.
- **One THEME block** names all 30 colors and fonts once. The map points, 3D columns and legend read from it.
- **Every path is relative.** The `noindex` tag and the favicon link are removed. The only link to our site is the story link, set once in CONFIG.
- **README.md and README.html** ship in the folder: ten steps for a non-specialist, two printed pages.
- **Two logos were swapped for clean originals** on Dylan's call. The copies in `public/images/nccf-data/` (`acc-logo.png`, `natrx-white.svg`) carry embedded content credentials naming an AI tool. The package uses `scripts/nccf-handoff/assets/`: the brand SVG, and a pure crop of the ACC logo from the DNCR site. The build fails if any package file carries those markers.
- **Step 4 of the README says it straight** (Dylan's call): the download buttons work as shipped and the page can go live that way; the ArcGIS steps apply when the files are moved.

### How it was checked

Each stage was built by one agent and checked by a fresh one. Final reviews on the zip: portability, key, parity against live, and two cold reads of the README.

- With a key supplied at test time only, the package matched the live page: zero differing pixels, zero style differences, identical map state in Satellite, Street, 2D and 3D, copy word for word.
- The key and the Mapbox account name appear nowhere in the package, the zip bytes or the branch's commits.
- Zero requests to any Natrx host. Runs at a site root, in a nested folder, on a strict host.

### What went wrong, and how it was solved

- An orchestrator scratch copy of the live page held the key on disk in the session temp folder. Deleted. A reviewer's log also caught the key from Mapbox's attribution link; it scrubbed its file, but a copy remains in that session's temporary transcript on the Mac mini.
- The first settings pass left Download buttons that looked live with no address when CONFIG had a typo, and a setup notice that overlapped map controls at three screen shapes. Both fixed and swept across 192 sizes.
- The README failed the "no guessing" bar three rounds running. The remaining guesses need real accounts (Mapbox, ArcGIS Online, NCCF's host) and cannot be settled by wording. Reported to Dylan, who chose to ship.

### Watch for

- **The live Mapbox key is not URL-restricted.** It answered from 127.0.0.1. It sits on Dylan's personal account. Lock it to `nccf.natrx.report`.
- **Nobody has run the ArcGIS Online upload.** New item may ask for an item type for the zipped GeoJSON. The README sends that question to Nick.
- **Mapbox asks for a payment card** before a new account can create a key (its docs). NCCF should know before their IT person starts.
- **A host that blocks inline scripts** (a strict Content-Security-Policy) would leave the map and Download buttons off. Ask NCCF's IT.
- A well-shaped but wrong key shows the still image with no notice. The README has a line for it.
- The Mapbox account name appears in `docs/ISSUES_AND_SOLUTIONS.md`, `docs/SESSION_HANDOFF.md`, this file's history and `harness/nccf/css-diff.mjs`. It matters only if the repo is shared.
- Chromium only. Safari, Firefox and real phones were not run.
- `www.nccoast.org/resources` returned 403 to an automated check. Open it once by hand.

### Later the same day

- On Dylan's word, PR #11 puts the two clean logos on the live page and lists Nick Brady, nick@natrx.io, under "Questions about the data". The package was rebuilt to match, and its README names Nick as the data contact.
- Dylan chose to leave the Mapbox key as it is.
- PR #11 merged and verified live. Dylan sent the zip to Jacob Boyd the same afternoon, with a note covering the Mapbox key (payment card, 50,000 free map loads a month), the download buttons and the inline-script question for their IT.

### Next step

NCCF adds their key, restyles, and sends back their edited `index.html` before going live. Nick tries one real ArcGIS Online upload of the two files. Unchanged from before: the license from NCCF and the report PDF from Nick.
