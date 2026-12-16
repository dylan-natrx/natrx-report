/**
 * Checks the packaging stage of build.mjs runs before it ships anything.
 *
 *   checkReadmeAgainstPage   every line and search text the README quotes is really in the page
 *   forbiddenText            no dashes, no key, no trace of the old key's account, in any file
 *   contentCredentials       no embedded record of the tool that made an image, in any file
 *
 * Each returns a list of problems, written for a person. An empty list is a pass.
 * Nothing here writes a file.
 */

/**
 * Texts the README sets in code type that are NOT in the page, each with the
 * reason. Every other code-type text in the README must be found in the page.
 * So a new quote added to the README is checked without touching this file,
 * and a quote that is not page text has to be listed here on purpose.
 */
const NOT_PAGE_TEXT = new Map([
  ['https://', 'part of a web address, explained to the reader'],
  ['NCCF shoreline page', 'the name the reader gives the key at Mapbox'],
  ['nccoast.org', "the reader's own site name"],
  ['pk.', 'how a Mapbox public key starts'],
  ['nccf-shoreline-data-page', "the package folder's name"],
  ['public_html', "a folder on the reader's web host"],
  ['wp-content', "a folder on the reader's web host"],
  ['https://www.nccoast.org/nccf-shoreline-data-page/', "the page's address once it is uploaded"],
  ["finalReportPDF: 'https://YOUR-REPORT-LINK.pdf',", 'an "After" example'],
  ['3 MB', 'an "After" example'],
  ['CC BY 4.0', 'an "After" example'],
  ['cd', 'typed into Terminal'],
  ['cmd', 'typed into Windows'],
  ['py', 'typed into Windows'],
  ['python3', 'typed into Terminal'],
  ['localhost:8000', 'the preview address'],
  ['Source+Sans+3', 'an "After" example'],
  ["'Source Sans 3'", 'an "After" example'],
])

/**
 * Texts the README puts in plain double quotes and says the reader will see
 * on the page. Each must be in the README, in quotes, and in the page's words.
 */
const SAID_ON_PAGE = [
  'Page settings need a fix',
  'Map setup needed. Add your Mapbox key to turn on the interactive map. See README, step 2.',
  'Coming soon',
  'Read the story',
  'How to use this data',
]

/**
 * Things the README names without quoting, such as "the CONFIG block" or "the
 * Google Fonts link". Each pair is the README's wording and the page text that
 * wording relies on.
 */
const NAMED_IN_README = [
  ['CONFIG block', 'CONFIG: the settings for this page'],
  ['Downloads section', 'id="downloads"'],
  ['Google Fonts link', 'family=Familjen+Grotesk'],
  ['second line ending `-rgb`', '-rgb:'],
  ['`--sans` line', "--sans:'Familjen Grotesk'"],
]

const ELLIPSIS = '\u2026'

/**
 * Pulls what the README quotes out of its Markdown.
 *
 *   lines  the "Before:" lines of its code blocks, with the label cut off. What
 *          is left, leading spaces included, is a whole line of index.html. A
 *          line may stand in an ellipsis for words it leaves out.
 *   spans  every text set in code type outside the code blocks.
 */
export function readmeQuotes(md) {
  const lines = []
  const spans = new Set()
  let fence = null // the indent of the open code block, or null outside one
  let label = null // 'Before', 'After', or null for a block with no labels

  for (const raw of md.split('\n')) {
    const open = raw.match(/^(\s*)```/)
    if (open) {
      fence = fence === null ? open[1].length : null
      label = null
      continue
    }
    if (fence === null) {
      for (const m of raw.matchAll(/`([^`]+)`/g)) spans.add(m[1])
      continue
    }
    const line = raw.slice(fence)
    if (line.startsWith('Before:')) label = 'Before'
    else if (line.startsWith('After: ')) label = 'After'
    else if (!line.startsWith('       ')) label = null
    // "Before:" and "After: " are both seven characters, and so is the indent of a line that carries on.
    if (label === 'Before') lines.push(line.slice(7))
  }
  return { lines, spans: [...spans] }
}

/** The page's words as a reader sees them: tags out, joined spaces as spaces. */
function wordsOf(html) {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
}

export function checkReadmeAgainstPage(md, html) {
  const problems = []
  const pageLines = html.split('\n')
  const { lines, spans } = readmeQuotes(md)

  if (lines.length === 0) problems.push('found no "Before:" lines in the README. Its code blocks have changed shape.')
  for (const quoted of lines) {
    // An ellipsis stands for left-out words: the line must start with what is before it and end with what is after.
    const pieces = quoted.split(ELLIPSIS)
    const head = pieces[0]
    const tail = pieces.length > 1 ? pieces[pieces.length - 1] : null
    const found = pageLines.some((l) =>
      tail === null ? l === quoted : l.startsWith(head) && l.endsWith(tail) && l.length >= head.length + tail.length,
    )
    if (!found) problems.push(`the README shows this "Before" line, and index.html has no such line: ${JSON.stringify(quoted)}`)
  }

  for (const span of spans) {
    if (NOT_PAGE_TEXT.has(span)) continue
    if (!html.includes(span)) {
      problems.push(
        `the README quotes ${JSON.stringify(span)}, which is not in index.html. ` +
          'If it is not meant to be page text, add it to NOT_PAGE_TEXT in checks.mjs with the reason.',
      )
    }
  }
  for (const span of NOT_PAGE_TEXT.keys()) {
    if (!spans.includes(span)) problems.push(`NOT_PAGE_TEXT in checks.mjs lists ${JSON.stringify(span)}, which the README no longer quotes. Remove it.`)
  }

  const words = wordsOf(html)
  for (const said of SAID_ON_PAGE) {
    if (!md.includes(`"${said}"`)) problems.push(`SAID_ON_PAGE in checks.mjs lists ${JSON.stringify(said)}, which the README no longer says in quotes.`)
    // Some of these sit in the page's markup with tags between the words, some inside its script as written.
    if (!words.includes(said) && !html.includes(said)) problems.push(`the README says the page shows ${JSON.stringify(said)}, which is not in index.html`)
  }
  for (const [wording, pageText] of NAMED_IN_README) {
    if (!md.includes(wording)) problems.push(`NAMED_IN_README in checks.mjs lists ${JSON.stringify(wording)}, which the README no longer says.`)
    if (!html.includes(pageText)) problems.push(`the README names "${wording}", and index.html has no ${JSON.stringify(pageText)}`)
  }
  return problems
}

/** The account the old key belonged to, written in pieces so this file does not hold the name it hunts for. */
const OLD_ACCOUNT = ['dylan', 'dibona'].join('')

/**
 * A Mapbox key carries its account name inside it in base64. Base64 writes the
 * same text three ways, depending on where the text falls in a group of three
 * bytes. This returns the part of each way that does not depend on the
 * neighbouring text.
 */
function base64Forms(text) {
  const forms = []
  for (let lead = 0; lead < 3; lead++) {
    const encoded = Buffer.from('\0'.repeat(lead) + text).toString('base64').replace(/=+$/, '')
    const start = Math.ceil((lead * 8) / 6)
    const end = Math.floor(((lead + text.length) * 8) / 6)
    forms.push(encoded.slice(start, end))
  }
  return forms
}

// A real key is "pk." or "sk." and then a long run of key characters. The bare "pk." in the README is not one.
const KEY_SHAPES = [/\bpk\.[A-Za-z0-9_-]{20,}/, /\bsk\.[A-Za-z0-9_-]{20,}/]
const ACCOUNT_SHAPES = [new RegExp(OLD_ACCOUNT, 'i'), ...base64Forms(OLD_ACCOUNT).map((f) => new RegExp(f))]

/**
 * Looks through one file's bytes for what must never ship.
 * Keys and the account name are looked for in every file. Dashes are looked
 * for only where `dashes` is true. The caller decides that: every text file
 * except Mapbox's own library, which ships exactly as Mapbox wrote it.
 */
export function forbiddenText(name, bytes, { dashes }) {
  const problems = []
  const raw = bytes.toString('latin1')
  if (KEY_SHAPES.some((re) => re.test(raw))) problems.push(`${name} contains something shaped like an access key`)
  if (ACCOUNT_SHAPES.some((re) => re.test(raw))) problems.push(`${name} names the account the old key belonged to`)
  if (dashes) {
    const text = bytes.toString('utf-8')
    const em = text.split('\u2014').length - 1
    const en = text.split('\u2013').length - 1
    if (em || en) problems.push(`${name} contains ${em} em dash(es) and ${en} en dash(es)`)
  }
  return problems
}

/**
 * Content credentials (C2PA) are a record some tools embed in the images they
 * save, naming the tool. A PNG carries it in a chunk called caBX. An SVG
 * carries it in a c2pa block. Either marker, in any file, stops the build.
 * Nothing is exempt. The fix is a clean file made from the original, kept in
 * assets/, as build.mjs does for two logos.
 */
export function contentCredentials(name, bytes) {
  const raw = bytes.toString('latin1')
  const found = ['c2pa', 'caBX'].filter((marker) => raw.includes(marker))
  return found.length ? [`${name} carries embedded content credentials (found ${found.join(' and ')})`] : []
}
