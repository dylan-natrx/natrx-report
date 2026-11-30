import { readFileSync } from 'fs'
import { join } from 'path'

/**
 * Serves the NCCF shoreline data page, docs/nccf/reference/data-page.html,
 * at nccf.natrx.report/data. The file is a complete HTML document and is
 * returned unchanged.
 *
 * The middleware matcher excludes "data/" with its slash. Files inside
 * /data/ stay static and skip the middleware, and the bare path /data
 * reaches the tenant rewrite and lands here. The download files the page
 * offers live under /data/files/, in public/data/files/. The JSON files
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

export const dynamic = 'force-dynamic'

export function GET() {
  return new Response(page, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  })
}
