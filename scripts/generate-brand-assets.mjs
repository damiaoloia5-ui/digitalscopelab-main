/**
 * Rasterizes the brand SVG sources into distribution-ready assets.
 * Run via `npm run assets:brand`; the outputs are committed to public/.
 * Dev-only dependency: sharp. Not part of the runtime bundle.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

import sharp from 'sharp'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const brandDir = path.join(root, 'src', 'assets', 'brand')
const outDir = path.join(root, 'public')

async function main() {
  await mkdir(outDir, { recursive: true })

  const iconSvg = await readFile(path.join(brandDir, 'icon.svg'))
  // Phase 6.2.3：OG 双语分图（head.ts 按 locale 路由 og-zh/og-en）
  const ogSvg = await readFile(path.join(brandDir, 'og.svg'))
  const ogZhSvg = await readFile(path.join(brandDir, 'og.zh.svg'))

  const targets = [
    { file: 'favicon-16x16.png', size: 16 },
    { file: 'favicon-32x32.png', size: 32 },
    { file: 'apple-touch-icon.png', size: 180 },
    { file: 'icon-192.png', size: 192 },
    { file: 'icon-512.png', size: 512 },
  ]
  for (const { file, size } of targets) {
    await sharp(iconSvg, { density: 384 }).resize(size, size).png().toFile(path.join(outDir, file))
    console.log(`✓ ${file} (${size}x${size})`)
  }

  await sharp(ogSvg)
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, 'og-en.png'))
  console.log('✓ og-en.png (1200×630)')

  await sharp(ogZhSvg)
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, 'og-zh.png'))
  console.log('✓ og-zh.png (1200×630)')

  await writeFile(path.join(outDir, 'favicon.svg'), iconSvg)
  console.log('✓ favicon.svg')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
