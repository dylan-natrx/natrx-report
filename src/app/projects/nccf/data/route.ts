import { readFileSync } from 'fs'
import { join } from 'path'

/**
 * Serves the NCCF shoreline data page, docs/nccf/reference/data-page.html,
 * at nccf.natrx.report/data. The file is a complete HTML document. It is
 * returned as written, with one substitution: the placeholder for the map
 * access token is replaced with the value of NEXT_PUBLIC_MAPBOX_TOKEN.
 *
 * The token is a public one and is read when the request is handled. If the
 * variable is missing or malformed the placeholder becomes an empty string,
 * and the page keeps its static map image.
 *
 * The middleware matcher excludes "data/" with its slash. Files inside
 * /data/ stay static and skip the middleware, and the bare path /data
 * reaches the tenant rewrite and lands here. The download files the page
 * offers live under /data/files/, in public/data/files/, and the map's
 * library and data under /data/map/, in public/data/map/. The JSON files
 * beside this handler are not served.
 *
 * The file is read from disk once at module load, so restart the dev server
 * after editing it. The literal process.cwd() join is what Vercel's output
 * file tracing follows to include the file in the deployed function. Do not
 * refactor it into a variable or helper.
 *
 * The page is deliberately noindex and unlinked for now: nothing points to
 * it, and both the header below and the meta tag in the file keep it out of
 * search results.
 */

const page = readFileSync(
  join(process.cwd(), 'docs/nccf/reference/data-page.html'),
  'utf-8',
)

const TOKEN_PLACEHOLDER = '%%MAPBOX_TOKEN%%'

function mapToken(): string {
  const value = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? ''
  return /^pk\.[A-Za-z0-9._-]+$/.test(value) ? value : ''
}

export const dynamic = 'force-dynamic'

export function GET() {
  return new Response(page.replace(TOKEN_PLACEHOLDER, mapToken()), {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  })
}
