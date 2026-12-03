# NCCF Shoreline Erosion Analysis

Public-facing project page for the Natrx engagement with the North Carolina Coastal Federation. Second project on the `natrx.report` platform, after Billion Oyster Project.

**Status:** Draft 2 built and revised through a 2026-08-28 editorial and design pass. See `STATUS.md` first.
**Home:** `nccf.natrx.report`, live behind the gate. **The deployed site is behind the reference file.**
**Target:** publication follows NCCF's own data release, expected fall 2026. No date yet.

**Update, 2026-12-03:** the story page is public at `nccf.natrx.report`, and a second page, the open data page, is live at `nccf.natrx.report/data` (noindex, unlinked, awaiting NCCF sign-off). The Status, Home and Current blockers lines here describe August and are history. `STATUS.md` is current: start at its last sessions.

---

## The data page

- **What it is:** where agencies and researchers see, download and cite the shoreline erosion dataset. Brief: "Hosted Erosion Data Brief" in Natrx's Notion, by Nick Brady.
- **Where it lives:** one file, `reference/data-page.html`, served by `src/app/projects/nccf/data/route.ts`. Downloads in `public/data/files/`, map data in `public/data/map/`.
- **Standing rules:** in the repo's `CLAUDE.md` under "NCCF data page".
- **Open calls for the owner:** `CALLS-FOR-DYLAN.md` in the Marketing shared drive, `_natrx.report-pages/NCCF x Natrx/_data-page-handoff/`. The draft note to Jacob Boyd is beside it.

## Documents here

| File | What it holds |
|---|---|
| `STATUS.md` | **Read first.** Where the page actually is, what changed after the lock, and what is stale. |
| `EDITORIAL.md` | The spine, the lead, the carbon decision, register and rules. Locked 2026-08-27, **amended during the draft 2 session, see `STATUS.md`.** |
| `CLAIMS.md` | Every number, its source, and whether it can be published. **Read before writing any copy.** |
| `OPEN-QUESTIONS.md` | What blocks the build. Owners and status. |
| `DESIGN-DIRECTION.md` | How this page differs structurally from BOP, and why. |

Read `STATUS.md`, then `EDITORIAL.md` and `CLAIMS.md`. Everything else depends on what can actually be asserted.

## Where these came from

Rebuilt 2026-08-27 from primary sources, replacing a July draft set that predated both the SOW read and the Jacob Boyd interview. Sources, all in the sibling `NCCF x Natrx/` folder:

- The signed SOW, 2025-04-04, Natrx to NCCF, $350,000 across four phases
- Jacob Boyd interview, 2026-08-17, transcribed to `files/INTERVIEW-JACOB-2026-08-17.md`
- Nick Brady interview and follow-up email, 2026-07-22
- Nick Brady update call, 2026-06-17
- Wetland Stop-Loss executive summary, Natrx internal memo
- The July document set, preserved at `NCCF x Natrx/files/`

The July originals are superseded, not deleted. Where they disagree with these, these govern.

## The short version

A coast that everyone knew was eroding had never been measured whole. When it was, the loss turned out to be concentrated: the fastest 10% of eroding locations account for 43.44% of all land lost. The lead is economic. Better erosion data lets living shorelines be sized to the conditions actually measured at a site, rather than built to whatever the permit allows, which is less tonnage and less public money for the same protection. That framing comes from the client, on record.

Carbon appears once, as the reason the grant exists, plus the program's 600-acre protection target. Natrx measured no carbon. No tonnage figures, no Verra, no global percentages. See `EDITORIAL.md`.

## What this is not

**It is not BOP with different colors.** Scaffold from `src/app/projects/demo/`. If the NCCF page ends up as a five-section scroll with a hero map and a slide-out drawer, the platform was expensive theming.

## Current blockers

1. **Mobile.** The served file is a fragment with no viewport meta, so no breakpoint fires and a phone lays the page out at ~1000px. Structural fix first, then a real responsive pass. See `STATUS.md`.
2. **The shared credential is burned.** The repo is public and the retired shared credential is in its history. NCCF needs a fresh hash, and demo's needs rotating.
3. **Whether the Lise Montefiore review gate still applies.** If it does, it has the longest lead time left.
4. **The publication date.** No page ships promising a dataset that is not public.
5. **The headline and the page title.** Both reopened, both parked.

The imagery blocker from the July concept is closed: the built page uses real photography and a data-driven interactive.
