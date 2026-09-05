/**
 * Post-build sitemap generator.
 * Derives URLs from the prerendered dist/*.html files (single source of
 * truth — no route list duplication). Excludes 404.html.
 * Wired into `npm run build` (ARCHITECTURE §8).
 */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const distDir = path.join(root, 'dist')
const siteUrl = process.env.VITE_SITE_URL ?? 'https://digitalscopelab.com'

async function main() {
  const files = (await readdir(distDir)).filter(
    (file) => file.endsWith('.html') && file !== '404.html',
  )

  const urls = files
    .map((file) => (file === 'index.html' ? '' : `/${file.replace(/\.html$/, '')}`))
    .sort()

  const today = new Date().toISOString().slice(0, 10)
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${siteUrl}${url}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`

  await writeFile(path.join(distDir, 'sitemap.xml'), xml)
  console.log(`✓ sitemap.xml (${urls.length} urls: ${urls.join(', ') || '/'})`)

  // sanity: ensure dist/index.html exists (build actually prerendered)
  await readFile(path.join(distDir, 'index.html'))
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
