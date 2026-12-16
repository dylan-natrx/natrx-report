/**
 * Builds the standalone copy of the NCCF shoreline data page for handoff.
 *
 *   node scripts/nccf-handoff/build.mjs --out <dir>
 *
 * Writes <dir>/nccf-shoreline-data-page/, a plain static folder that runs on
 * any web host, at a site root or inside any subfolder:
 *
 *   index.html   the page
 *   images/      the five images the page shows
 *   map/         the map's data, and vendor/ with the Mapbox library and its licence
 *   files/       the two downloads the page offers
 *
 * The page comes from docs/nccf/reference/data-page.html, the same file the
 * live site serves at nccf.natrx.report/data. That file is read and never
 * written. The copy is made by a short list of steps (see STEPS below). Each
 * step is an exact find and replace that states how many matches it expects.
 * If the source page has changed so that a count is off, the build stops and
 * says which step failed, so a drifted source cannot produce a quietly wrong
 * package. Fix the step to match the source, then run again.
 *
 * No Mapbox access key is ever written. The page ships with a placeholder,
 * and with the placeholder in place it shows its still coast image under a
 * "Map setup needed" notice.
 *
 * The steps come in two passes. The first, in this file, makes the page stand
 * alone: paths, search engines, the key placeholder. The second, in
 * settings.mjs, makes it easy to own: one CONFIG block for the key and the
 * links, one THEME block for every color and font, and plain comments.
 *
 * Plain Node 22, no dependencies. Safe to run again: only the
 * nccf-shoreline-data-page folder inside <dir> is replaced.
 */

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { KEY_PLACEHOLDER, SETTINGS_STEPS, checkSettings } from './settings.mjs'

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const SOURCE_PAGE = join(REPO, 'docs/nccf/reference/data-page.html')
const PUBLIC = join(REPO, 'public')
const PACKAGE_NAME = 'nccf-shoreline-data-page'

/**
 * Every file the package carries: where it lives in the repo's public folder,
 * and where it goes in the package, relative to index.html.
 */
const ASSETS = [
  ['images/nccf-data/nccf-logo.png', 'images/nccf-logo.png'],
  ['images/nccf-data/acc-logo.png', 'images/acc-logo.png'],
  ['images/nccf-data/natrx-logo.png', 'images/natrx-logo.png'],
  ['images/nccf-data/coast-points.svg', 'images/coast-points.svg'],
  ['images/nccf-data/natrx-white.svg', 'images/natrx-white.svg'],
  ['data/map/points.geojson', 'map/points.geojson'],
  ['data/map/hex-meta.json', 'map/hex-meta.json'],
  ['data/map/hex-r7.geojson', 'map/hex-r7.geojson'],
  ['data/map/vendor/mapbox-gl-3.23.1.js', 'map/vendor/mapbox-gl-3.23.1.js'],
  ['data/map/vendor/mapbox-gl-3.23.1.css', 'map/vendor/mapbox-gl-3.23.1.css'],
  ['data/map/vendor/LICENSE-mapbox-gl.txt', 'map/vendor/LICENSE-mapbox-gl.txt'],
  ['data/files/nc_sca_1m_2012-2022_marsh_edge.gpkg', 'files/nc_sca_1m_2012-2022_marsh_edge.gpkg'],
  ['data/files/nc_sca_1m_2012-2022_marsh_edge_geojson.zip', 'files/nc_sca_1m_2012-2022_marsh_edge_geojson.zip'],
]

function fail(message) {
  console.error(`\nnccf-handoff build failed: ${message}\n`)
  process.exit(1)
}

/**
 * Replaces every exact occurrence of `find` with `put`, and stops the build
 * unless the number of occurrences is exactly `expect`.
 */
function swap(html, { find, put, expect }, stepName) {
  const found = html.split(find).length - 1
  if (found !== expect) {
    fail(
      `step "${stepName}" expected ${expect} match(es) of ${JSON.stringify(find)} and found ${found}. ` +
        'The source page has changed. Update the step to match it.',
    )
  }
  return html.split(find).join(put)
}

/**
 * The pipeline. Steps run in order over the page's HTML as one string. Each
 * has a name, a note on why it exists, and one or more exact swaps. A step may
 * also carry a `run` function for work a swap cannot do, such as moving a block;
 * it runs after the step's swaps and must check what it finds. The settings
 * pass (settings.mjs) adds its steps after the ones written here.
 */
const STEPS = [
  {
    name: 'image paths',
    why: 'The live site serves images from /images/nccf-data/. In the package they sit in images/ beside index.html.',
    swaps: [{ find: '"/images/nccf-data/', put: '"images/', expect: 5 }],
  },
  {
    name: 'download paths',
    why: 'The two download links point into files/ beside index.html.',
    swaps: [{ find: 'href="/data/files/', put: 'href="files/', expect: 2 }],
  },
  {
    name: 'map paths',
    why:
      'The map script names its library, its points, its hexagon figures, and builds the hexagon file path ' +
      'at run time. All four move from /data/map/ to map/ beside index.html.',
    swaps: [{ find: "'/data/map/", put: "'map/", expect: 4 }],
  },
  {
    name: 'allow search engines',
    why: 'The live page is marked noindex. This copy is meant to be public, so the line is removed.',
    swaps: [{ find: '<meta name="robots" content="noindex">\n', put: '', expect: 1 }],
  },
  {
    name: 'drop our favicon',
    why: "The icon link points at the Natrx site's icon. The host's own site supplies its own.",
    swaps: [{ find: '<link rel="icon" href="/images/favicon.png">\n', put: '', expect: 1 }],
  },
  {
    name: 'key placeholder',
    why:
      'The live site fills this attribute with its own Mapbox key when it serves the page. The package ' +
      'carries a placeholder. Until a real key replaces it, the page shows its still coast image.',
    swaps: [
      { find: 'data-token="%%MAPBOX_TOKEN%%"', put: `data-token="${KEY_PLACEHOLDER}"`, expect: 1 },
    ],
  },
  ...SETTINGS_STEPS,
]

/**
 * Checks run on the finished page. They catch what the steps cannot: a new
 * path, link or key added to the source since this script was written.
 */
function checkPage(html) {
  const problems = []
  const count = (re) => (html.match(re) || []).length

  // A quote or bracket followed by a single slash and a letter is a path from the site root.
  const rootPaths = html.match(/["'(]\/[A-Za-z][^"'()\s]*/g) || []
  if (rootPaths.length) problems.push(`paths from the site root remain: ${rootPaths.join(', ')}`)

  // The story page's address is set once, in the CONFIG block. Anything else naming our host is new.
  const ours = count(/natrx\.report/g)
  if (ours !== 1) problems.push(`expected 1 mention of natrx.report (the storyPage setting) and found ${ours}`)

  if (/pk\.eyJ/.test(html)) problems.push('the page contains something shaped like a Mapbox key')
  if (html.includes('%%')) problems.push('an unfilled %% placeholder remains')
  if (count(new RegExp(KEY_PLACEHOLDER, 'g')) !== 1) problems.push('the key placeholder should appear exactly once')
  if (/noindex/.test(html)) problems.push('noindex is still present')
  if (/rel="icon"/.test(html)) problems.push('an icon link is still present')

  // The settings pass: the CONFIG and THEME blocks, and no color or font written anywhere else.
  checkSettings(html, problems)

  if (problems.length) fail(`the finished page did not pass its checks:\n  - ${problems.join('\n  - ')}`)
}

function main() {
  const outFlag = process.argv.indexOf('--out')
  const outArg = outFlag === -1 ? undefined : process.argv[outFlag + 1]
  if (!outArg) fail('usage: node scripts/nccf-handoff/build.mjs --out <dir>')

  const packageDir = join(resolve(outArg), PACKAGE_NAME)

  // 1. Read the page and run the steps.
  let html = readFileSync(SOURCE_PAGE, 'utf-8')
  const sourceLines = html.split('\n').length
  console.log(`Source: ${SOURCE_PAGE}`)
  for (const step of STEPS) {
    for (const s of step.swaps) html = swap(html, s, step.name)
    if (step.run) html = step.run(html, (message) => fail(`step "${step.name}": ${message}`))
    const total = step.swaps.reduce((n, s) => n + s.expect, 0)
    console.log(`  step  ${step.name.padEnd(22)} ${total} match(es)`)
  }
  checkPage(html)

  // 2. Make sure every asset exists before anything is written.
  for (const [from] of ASSETS) {
    if (!existsSync(join(PUBLIC, from))) fail(`missing asset: public/${from}`)
  }

  // The page reads the hexagon file's name from hex-meta.json. Make sure the package carries that file.
  const meta = JSON.parse(readFileSync(join(PUBLIC, 'data/map/hex-meta.json'), 'utf-8'))
  for (const stat of Object.values(meta.stats || {})) {
    if (stat.file && !ASSETS.some(([, to]) => to === `map/${stat.file}`)) {
      fail(`hex-meta.json names ${stat.file}, which is not in the ASSETS list`)
    }
  }

  // 3. Write the package. Only this one folder is replaced.
  rmSync(packageDir, { recursive: true, force: true })
  mkdirSync(packageDir, { recursive: true })
  writeFileSync(join(packageDir, 'index.html'), html)
  for (const [from, to] of ASSETS) {
    mkdirSync(dirname(join(packageDir, to)), { recursive: true })
    cpSync(join(PUBLIC, from), join(packageDir, to))
  }

  // 4. Report.
  console.log(`\nWrote ${packageDir}`)
  console.log(`  index.html  ${html.split('\n').length} lines (source ${sourceLines})`)
  let bytes = Buffer.byteLength(html)
  for (const [, to] of ASSETS) bytes += statSync(join(packageDir, to)).size
  console.log(`  ${ASSETS.length + 1} files, ${bytes.toLocaleString('en-US')} bytes`)
}

main()
