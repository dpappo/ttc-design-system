import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const browser = await chromium.launch(
  process.env.TTC_BROWSER === 'chromium' ? {} : { channel: 'chrome' },
)
try {
  const page = await browser.newPage({ viewport: { width: 1360, height: 920 }, colorScheme: 'light' })
  page.setDefaultTimeout(7000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('requestfailed', (request) => errors.push(request.url().slice(0, 100)))
  await page.context().setOffline(true)
  await page.goto(pathToFileURL('release/TTC Design System.html').href)
  await page.locator('h1').waitFor()
  assert.equal(await page.locator('h1').innerText(), 'Station Tiles')
  assert.equal(
    await page.evaluate(async () => {
      await document.fonts.ready
      return document.fonts.check('60px Station')
    }),
    true,
  )
  await page.locator('.kit-button').click()
  for (const link of await page.locator('.downloads [download]').all()) {
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()])
    const name = download.suggestedFilename()
    assert.deepEqual(await readFile(await download.path()), await readFile('public/' + name))
    console.log('Verified offline download', name)
  }
  await page.keyboard.press('Escape')
  await page.locator('aside summary').filter({ hasText: 'Resources' }).click()
  await page.locator('aside [href="#photographs"]').click()
  await page.locator('aside [href="#photographs"][aria-current]').waitFor()
  assert.equal(await page.locator('.photos img').count(), 10)
  for (const img of await page.locator('.photos img').all()) {
    await img.scrollIntoViewIfNeeded()
    await img.evaluate((img) => img.decode())
  }
  await page.evaluate(() => {
    location.hash = 'graphics/G-04-A001'
  })
  await page.getByRole('heading', { name: 'Wheelchair accessible' }).waitFor()
  assert.equal(await page.locator('.plate-grid a').count(), 17)
  assert.deepEqual(errors, [])
  console.log('Offline fonts, photographs and files verified')
} finally {
  await browser.close()
}
