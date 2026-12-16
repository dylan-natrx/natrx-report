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
 *   README.md    the setup guide for whoever puts the page on their site
 *   README.html  the same guide, to open in a browser or print
 *
 * and beside it <dir>/nccf-shoreline-data-page.zip, the same folder zipped.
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
 * The last stage packs it (see "Packaging" below): it checks the guide against
 * the page, looks through every file for what must never ship, writes the zip,
 * unpacks the zip again to prove it matches the folder, and prints every file
 * with its size.
 *
 * Plain Node 22 and the system's zip and unzip, no dependencies. Safe to run
 * again: only the nccf-shoreline-data-page folder and nccf-shoreline-data-page.zip
 * inside <dir> are replaced. Nothing else in <dir> is touched.
 */

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkReadmeAgainstPage, contentCredentials, forbiddenText } from './checks.mjs'
import { KEY_PLACEHOLDER, SETTINGS_STEPS, checkSettings } from './settings.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = resolve(HERE, '..', '..')
const SOURCE_PAGE = join(REPO, 'docs/nccf/reference/data-page.html')
const PUBLIC = join(REPO, 'public')
const PACKAGE_NAME = 'nccf-shoreline-data-page'

/**
 * Packaging.
 *
 * The setup guide is written by hand in readme/README.md. readme/README.html
 * is made from it by readme/build-readme.mjs. Both go in the package root.
 */
const README_DIR = join(HERE, 'readme')
const GUIDES = ['README.md', 'README.html']

/** Files read as text when looking for dashes. Everything else is treated as bytes. */
const TEXT_FILE = /\.(html|md|js|css|json|geojson|svg|txt)$/

/**
 * Mapbox's own library and licence ship exactly as Mapbox wrote them. The
 * library holds a table of punctuation marks, dashes among them, so the dash
 * rule does not apply here. The key and account checks still do.
 */
const THIRD_PARTY = 'map/vendor/'

/**
 * Every file in the package is given this one date, so that two builds of the
 * same source make the same zip, byte for byte.
 */
const PACKAGE_DATE = new Date(2026, 11, 16, 12, 0, 0)

/**
 * Every file the package carries: where it lives in the repo's public folder,
 * and where it goes in the package, relative to index.html.
 *
 * Two logos come from assets/ beside this script instead. The copies in
 * public/ carry embedded content credentials that should not ship to the
 * client, so the package takes clean files made from the originals.
 * README-FOR-NATRX.md says where each came from.
 */
const CLEAN_LOGOS = join(HERE, 'assets')
const ASSETS = [
  ['images/nccf-data/nccf-logo.png', 'images/nccf-logo.png'],
  [join(CLEAN_LOGOS, 'acc-logo.png'), 'images/acc-logo.png'],
  ['images/nccf-data/natrx-logo.png', 'images/natrx-logo.png'],
  ['images/nccf-data/coast-points.svg', 'images/coast-points.svg'],
  [join(CLEAN_LOGOS, 'natrx-white.svg'), 'images/natrx-white.svg'],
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

const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex')

/** Every file under `dir`, as paths relative to it with forward slashes, sorted. */
function filesUnder(dir, prefix = '') {
  const found = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix + entry.name
    if (entry.isDirectory()) found.push(...filesUnder(join(dir, entry.name), `${rel}/`))
    else found.push(rel)
  }
  return found.sort()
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
  //    A path is read from public/ unless it is a full path, as the two clean logos are.
  for (const [from] of ASSETS) {
    if (!existsSync(resolve(PUBLIC, from))) fail(`missing asset: ${resolve(PUBLIC, from)}`)
  }

  // The page reads the hexagon file's name from hex-meta.json. Make sure the package carries that file.
  const meta = JSON.parse(readFileSync(join(PUBLIC, 'data/map/hex-meta.json'), 'utf-8'))
  for (const stat of Object.values(meta.stats || {})) {
    if (stat.file && !ASSETS.some(([, to]) => to === `map/${stat.file}`)) {
      fail(`hex-meta.json names ${stat.file}, which is not in the ASSETS list`)
    }
  }

  // 3. Check the setup guide. Its two forms must carry the same words, and
  //    every line and search text it quotes must really be in the page.
  try {
    execFileSync(process.execPath, [join(README_DIR, 'build-readme.mjs'), '--check'], { stdio: 'pipe' })
  } catch (error) {
    fail(
      'README.md and README.html are out of step. Run "node scripts/nccf-handoff/readme/build-readme.mjs" ' +
        `to make the HTML again, then build again.\n${error.stderr || error.message}`,
    )
  }
  const guideMd = readFileSync(join(README_DIR, 'README.md'), 'utf-8')
  const guideProblems = checkReadmeAgainstPage(guideMd, html)
  if (guideProblems.length) fail(`the README does not match the page:\n  - ${guideProblems.join('\n  - ')}`)
  console.log('  check README.md and README.html carry the same words')
  console.log('  check every line and search text the README quotes is in index.html')

  // 4. Gather every file's bytes and look through them before anything is
  //    written: no dashes, no key, no trace of the account the old key belonged
  //    to, and no embedded content credentials.
  const files = new Map([['index.html', Buffer.from(html)]])
  for (const name of GUIDES) files.set(name, readFileSync(join(README_DIR, name)))
  for (const [from, to] of ASSETS) files.set(to, readFileSync(resolve(PUBLIC, from)))
  const names = [...files.keys()].sort()
  const shipProblems = names.flatMap((name) => [
    ...forbiddenText(name, files.get(name), { dashes: TEXT_FILE.test(name) && !name.startsWith(THIRD_PARTY) }),
    ...contentCredentials(name, files.get(name)),
  ])
  if (shipProblems.length) fail(`a file holds something that must not ship:\n  - ${shipProblems.join('\n  - ')}`)
  console.log(`  check ${names.length} files hold no dash, no key, no old account name and no content credentials`)

  // 5. Write the package. Only this one folder and this one zip are replaced.
  const outDir = resolve(outArg)
  const zipName = `${PACKAGE_NAME}.zip`
  const zipPath = join(outDir, zipName)
  rmSync(packageDir, { recursive: true, force: true })
  rmSync(zipPath, { force: true })
  for (const name of names) {
    const target = join(packageDir, name)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, files.get(name))
    utimesSync(target, PACKAGE_DATE, PACKAGE_DATE)
  }
  const onDisk = filesUnder(packageDir)
  if (onDisk.join('\n') !== names.join('\n')) {
    fail(`the folder should hold exactly the ${names.length} package files and holds: ${onDisk.join(', ')}`)
  }

  // 6. Zip the folder. Run from <dir> so every path starts with the folder's
  //    name. The files are named one by one, in sorted order. -X leaves out
  //    the extra fields macOS would add, -D leaves out folder entries, and the
  //    exclusions keep Finder's files out even if one appears mid-build.
  const zipPaths = names.map((name) => `${PACKAGE_NAME}/${name}`)
  try {
    execFileSync(
      'zip',
      ['-r', '-X', '-D', '-q', zipName, ...zipPaths, '-x', '*.DS_Store', '__MACOSX/*', '*/._*'],
      { cwd: outDir, stdio: 'pipe' },
    )
  } catch (error) {
    fail(`zip failed: ${error.stderr || error.message}`)
  }

  // 7. Prove the zip. Its list must be exactly the package files, and every
  //    file unpacked from it must match the folder byte for byte.
  const listed = execFileSync('unzip', ['-Z1', zipPath], { encoding: 'utf-8' }).split('\n').filter(Boolean)
  if (listed.join('\n') !== zipPaths.join('\n')) {
    fail(`the zip should list exactly the ${zipPaths.length} package files and lists: ${listed.join(', ')}`)
  }
  const unpackDir = mkdtempSync(join(tmpdir(), 'nccf-handoff-'))
  try {
    execFileSync('unzip', ['-q', zipPath, '-d', unpackDir], { stdio: 'pipe' })
    const unpacked = filesUnder(unpackDir)
    if (unpacked.join('\n') !== zipPaths.join('\n')) fail(`the zip unpacked to something else: ${unpacked.join(', ')}`)
    for (const name of names) {
      const want = sha256(files.get(name))
      const inFolder = sha256(readFileSync(join(packageDir, name)))
      const inZip = sha256(readFileSync(join(unpackDir, PACKAGE_NAME, name)))
      if (inFolder !== want) fail(`${name} in the folder does not match what was checked`)
      if (inZip !== want) fail(`${name} in the zip does not match the folder`)
    }
  } finally {
    rmSync(unpackDir, { recursive: true, force: true })
  }
  const zipBytes = readFileSync(zipPath)
  const zipProblems = forbiddenText(zipName, zipBytes, { dashes: false })
  if (zipProblems.length) fail(zipProblems.join('; '))

  // 8. Report: every file with its size, the folder's total, the zip's size.
  const size = (n) => n.toLocaleString('en-US').padStart(12)
  let total = 0
  console.log(`\nWrote ${packageDir}`)
  console.log(`  index.html is ${html.split('\n').length} lines (source ${sourceLines})\n`)
  for (const name of names) {
    total += files.get(name).length
    console.log(`  ${size(files.get(name).length)}  ${name}`)
  }
  console.log(`  ${size(total)}  folder total, ${names.length} files`)
  console.log(`\nWrote ${zipPath}`)
  console.log(`  ${size(zipBytes.length)}  ${zipName} (${(zipBytes.length / 1e6).toFixed(1)} MB), ${listed.length} files`)
  console.log(`  sha256 ${sha256(zipBytes)}`)
  console.log('  Unpacked and compared: every file in the zip matches the folder.')
}

main()
