// Render the distributable files themselves, including the source-specific palette.
import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
import { unzipSync, strFromU8 } from 'fflate'

const files = unzipSync(readFileSync('dist/ttc-graphics.zip'))
const index = JSON.parse(strFromU8(files['index.json']))
const entries = Object.entries(index).map(([code, { file }]) => [code, strFromU8(files[file])])
for (const [code, { symbol }] of Object.entries(index)) {
  if (symbol) entries.push([code + '-symbol', strFromU8(files[symbol])])
}
for (const [name, file] of Object.entries(files)) {
  if (name.startsWith('examples/') && name.endsWith('.svg'))
    entries.push([name.slice(9, -4), strFromU8(file)])
}
const browser = await chromium.launch(
  process.env.TTC_BROWSER === 'chromium' ? {} : { channel: 'chrome' },
)
try {
  const page = await browser.newPage()
  const rasters = await page.evaluate(async (records) => {
    const images = {}
    const canvas = document.createElement('canvas')
    for (const [code, source] of records) {
      const svg = new Image()
      svg.src = 'data:image/svg+xml,' + encodeURIComponent(source)
      await svg.decode()
      canvas.width = 256
      canvas.height = Math.round((256 * svg.naturalHeight) / svg.naturalWidth)
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(svg, 0, 0, canvas.width, canvas.height)
      images[code] = canvas.toDataURL().split(',')[1]
    }
    return images
  }, entries)
  writeFileSync(process.argv[2], JSON.stringify(rasters))
} finally {
  await browser.close()
}
