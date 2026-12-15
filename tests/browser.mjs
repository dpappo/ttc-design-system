import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'
import { writeFile, mkdir } from 'node:fs/promises'
const server = await preview({ preview: { host: '127.0.0.1', port: 4280 } })
const root = server.resolvedUrls.local[0]
const browser = await chromium.launch(
  process.env.TTC_BROWSER === 'chromium' ? {} : { channel: 'chrome' },
)
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  colorScheme: 'light',
  permissions: ['clipboard-write', 'clipboard-read'],
})
const page = await ctx.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
})
page.setDefaultTimeout(4000)
const click = (s) => page.locator(s).first().click()
const check = (s) => page.locator(s).first().waitFor({ state: 'visible' })
async function jump(id) {
  await page.evaluate((id) => {
    location.hash = id
  }, id)
  await page.waitForFunction(
    (id) => document.querySelector('aside a[aria-current]')?.hash === '#' + id,
    id,
  )
}
async function checkRepositoryLink() {
  const link = page.getByRole('link', { name: 'GitHub repository' })
  await link.waitFor()
  assert.equal(await link.getAttribute('href'), 'https://github.com/dpappo/ttc-design-system')
  assert.equal(await link.getAttribute('target'), '_blank')
  assert.equal(await link.getAttribute('rel'), 'noreferrer')
}
const exampleTabs = page.getByRole('tablist', { name: 'Example view' })
const axeResults = new Map()
async function scan(name) {
  const report = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  for (const item of report.violations) {
    for (const node of item.nodes) {
      const key = item.id + ' ' + node.target.join(' ')
      if (!axeResults.has(key)) axeResults.set(key, name + ': ' + node.failureSummary)
    }
  }
}
try {
  await page.goto(root)
  await check('.ttc-wall-name')
  await page.evaluate(() => document.fonts.ready)
  await checkRepositoryLink()
  await check('.top .ttc-button.kit-button')
  await check('.top .ttc-symbol')
  await check('.side .ttc-accordion a[aria-current]')
  await check('.control-station .ttc-field select')
  await check('.control-name .ttc-field input')
  const slugs = await page
    .locator('aside a[href^="#"]')
    .evaluateAll((links) => links.map((a) => a.hash.slice(1)))
  console.log('Pages:', slugs.length)
  await mkdir('node_modules/.cache/samples', { recursive: true })
  for (const width of [1440, 1024, 768, 320]) {
    await page.setViewportSize({ width, height: 880 })
    for (const id of slugs) {
      await jump(id)
      const clipping = await page.evaluate(() => {
        const issues = []
        if (document.documentElement.scrollWidth > innerWidth) issues.push('page overflow')
        for (const el of document.querySelectorAll(
          'article :is(.sample,.control,.ttc-wall-name,.stage,.ttc-sign,.preview-body,.compare,.ttc-header,.ttc-diagram,.ttc-field,.type-rows>div)',
        )) {
          if (el.clientWidth && el.scrollWidth > el.clientWidth + 2)
            issues.push(el.className + ': ' + el.scrollWidth + '/' + el.clientWidth)
        }
        return issues
      })
      if (clipping.length) errors.push(width + ' ' + id + ' ' + clipping.join(','))
      if (width === 1440) {
        await scan(id)
        if (await page.locator('.playground').count()) {
          await exampleTabs.getByRole('tab', { name: 'Code' }).click()
          await writeFile(
            'node_modules/.cache/samples/' + id + '.tsx',
            await page.locator('pre code').innerText(),
          )
          await exampleTabs.getByRole('tab', { name: 'Preview' }).click()
        }
      }
    }
    console.log(width + ' px checked')
  }
  console.log('Issues:', errors.length, Array.from(axeResults).slice(0, 25), errors)
  await jump('station-tiles')
  await click('.menu-toggle')
  await checkRepositoryLink()
  await page.locator('.menu summary').filter({ hasText: 'Foundations' }).click()
  await click('.menu .side a[href="#colour"]')
  await check('.contrast')
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.keyboard.press('Control+k')
  await check('.search-panel')
  await page.waitForSelector('.search-panel .ttc-field input:focus')
  await page.keyboard.type('station tiles')
  assert.equal(await page.locator('.search-panel input').inputValue(), 'station tiles')
  await page.keyboard.press('Enter')
  await page.locator('.station-tiles').first().waitFor()
  await page.locator('.control-station select').selectOption('Christie')
  await page.locator('.control-name input').fill('Toronto')
  await click('.tile-controls [role="switch"]')
  await check('.station-tiles [data-band=false]')
  await exampleTabs.getByRole('tab', { name: 'Code' }).click()
  assert.match(await page.locator('pre code').innerText(), /Toronto/)
  await click('.codebox .copy')
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /Christie/)
  await exampleTabs.getByRole('tab', { name: 'Preview' }).click()
  await click('[aria-label="Expand preview"]')
  await check('.preview-dialog[open]')
  await page.keyboard.press('Escape')
  await click('[aria-label="Reset preview"]')
  assert.equal(await page.locator('.station-tiles .ttc-wall-name').innerText(), 'ST. GEORGE')
  await click('[aria-label="Next variants"]')
  await exampleTabs.getByRole('tab', { name: 'Preview' }).focus()
  await page.keyboard.press('ArrowRight')
  await check('.playground .codebox')
  await click('.variant-grid button')
  await check('.playground .stage')
  assert.equal(await page.locator('.station-tiles .ttc-wall-name').innerText(), 'CHESTER')
  await click('.kit-button')
  for (const link of await page.locator('.downloads [download]').all()) {
    const [d] = await Promise.all([page.waitForEvent('download'), link.click()])
    console.log('Download:', d.suggestedFilename())
    assert.equal(await d.failure(), null)
  }
  await page.keyboard.press('Escape')
  await click('.theme-button')
  await page.waitForSelector('html[data-theme=dark]')
  await page.evaluate(() => Promise.allSettled(document.getAnimations().map((a) => a.finished)))
  for (const id of ['station-tiles', 'colour', 'direction-signs', 'buttons', 'alerts', 'text-fields']) {
    await jump(id)
    await scan('dark ' + id)
  }
  await jump('photographs')
  for (const img of await page.locator('.photos img').all()) {
    await img.scrollIntoViewIfNeeded()
    await img.evaluate((img) => img.decode())
  }
  await click('.photos button')
  await click('[aria-label="Next photo"]')
  await page.keyboard.press('Escape')
  await jump('dialog')
  await click('.stage .ttc-button')
  await page.keyboard.press('Escape')
  assert(await page.locator('.stage .ttc-button').evaluate((el) => document.activeElement === el))
  await jump('tabs')
  await page.locator('.stage [role=tab]').first().focus()
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.locator('.stage [role=tab][aria-selected=true]').textContent(), 'Streetcar')
  await jump('manual')
  assert.equal(await page.locator('.sign-schedule>div').count(), 75)
  await page.getByLabel('Search name, code or mount').fill('C-14')
  assert.equal(await page.locator('.sign-schedule>div').count(), 1)
  assert.match(await page.locator('.sign-schedule a').getAttribute('href'), /#page=222$/)
  await page.getByLabel('Show type in points').check()
  assert.match(await page.locator('.sizes-table tbody tr').first().innerText(), /848/)
  await page.getByLabel('Search station, map code or direction').fill('St George')
  assert.equal(await page.locator('.map-register>div').count(), 4)
  await click('.map-register a[href="#graphics/C-18-1Y-P-N"]')
  await check('.plate-inspector svg')
  assert.match(await page.locator('.plate-info h2').innerText(), /Downsview/)
  await click('[aria-label="Enlarge drawing"]')
  await page.getByRole('button', { name: '4×' }).click()
  assert.ok(await page.locator('.zoom-area').evaluate((el) => el.scrollWidth >= 3.99 * el.clientWidth))
  await page.keyboard.press('Escape')
  await page.locator('.proof-view').waitFor({ state: 'hidden' })
  await page.getByLabel('Graphic family').selectOption('A-20')
  assert.match(await page.locator('.plate-count').innerText(), /of 70/)
  await page.getByLabel('Symbol only').check()
  assert.equal(
    await page.locator('.plate-inspector .plate-face > svg[role=img]').getAttribute('viewBox'),
    '0 0 4000 4000',
  )
  await page.getByLabel('Graphic family').selectOption('B-07')
  assert.match(await page.locator('.plate-count').innerText(), /of 148/)
  await jump('graphics')
  await check('.plate-inspector svg')
  await page.getByLabel('Graphic family').selectOption('G-04')
  assert.match(await page.locator('.plate-count').innerText(), /397/)
  await page.getByLabel('Search by name or code').fill('G-04-D128')
  assert.equal(await page.locator('.plate-grid a').count(), 2)
  await click('[href="#graphics/G-04-D128-platform"]')
  await page.getByRole('heading', { name: 'Restricted Platform Width' }).waitFor()
  await page.keyboard.press('Control+k')
  await page.locator('.search-panel input').fill('G-04-A001')
  await page.locator('.search-panel input').press('Enter')
  await page.getByRole('heading', { name: 'Wheelchair accessible' }).waitFor()
  await page.locator('.plate-tools select').selectOption('24')
  await page.getByLabel('PDF colours').check()
  assert.equal(await page.locator('.plate-inspector path').nth(1).getAttribute('fill'), '#009bdf')
  await page.getByLabel('PDF colours').uncheck()
  await page.getByLabel('Panel', { exact: true }).uncheck()
  assert.equal(await page.locator('.plate-inspector svg rect').count(), 0)
  const [svgFile] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download SVG', exact: true }).click(),
  ])
  const xml = await (await import('node:fs/promises')).readFile(await svgFile.path(), 'utf8')
  assert.equal(svgFile.suggestedFilename(), 'G-04-A001.svg')
  assert.equal(
    await page.evaluate(
      (svg) =>
        new DOMParser().parseFromString(svg, 'image/svg+xml').querySelectorAll('svg[width="24"] path')
          .length,
      xml,
    ),
    3,
  )
  await page.getByLabel('Graphic family').selectOption('G-01')
  await page.getByLabel('Search by name or code').clear()
  await click('[aria-label="Next graphics"]')
  assert.equal(await page.locator('.plate-grid a').count(), 3)
  assert.equal(await page.locator('.assembled').count(), 15)
  await page.locator('details:has(.assembled) summary').first().click()
  await check('details[open] .assembled > svg')
  assert.equal(
    await page
      .locator('.assembled > svg')
      .first()
      .evaluate((el) => getComputedStyle(el).transform),
    'none',
  )
  console.log('Interactive checks complete')
  if (axeResults.size) console.log(Array.from(axeResults).slice(-15))
  assert.deepEqual(errors, [])
  assert.equal(axeResults.size, 0)
} finally {
  await browser.close()
  server.httpServer.close()
}
