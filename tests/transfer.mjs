import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 4285 } })
const root = server.resolvedUrls.local[0]
const browser = await chromium.launch(
  process.env.TTC_BROWSER === 'chromium' ? {} : { channel: 'chrome' },
)
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
})
const page = await context.newPage()
page.setDefaultTimeout(6000)
const problems = []
page.on('pageerror', (e) => problems.push(e.message))
page.on('requestfailed', (r) => {
  if (!r.failure()?.errorText.includes('ABORTED')) problems.push(r.url().slice(0, 100))
})
page.on('response', (r) => {
  if (r.status() >= 400) problems.push(r.status() + ' ' + r.url())
})
const button = (name) => page.getByRole('button', { name, exact: true })
const escape = () => page.keyboard.press('Escape')
const width = (width) => page.setViewportSize({ width, height: 900 })
async function checkRouteLabel(selector) {
  const badge = page.locator(selector + ' .story-number').first()
  const { ratio, offset, background } = await badge.evaluate((el) => {
    const box = el.getBoundingClientRect()
    const range = document.createRange()
    range.selectNodeContents(el.lastChild)
    const digits = range.getBoundingClientRect()
    return {
      ratio: box.width / box.height,
      offset: digits.left + digits.width / 2 - (box.left + box.width / 2),
      background: getComputedStyle(el).backgroundColor,
    }
  })
  assert.ok(Math.abs(ratio - 60 / 32) < 0.01, selector + ' route proportions')
  assert.ok(Math.abs(offset) < 1, selector + ' route alignment')
  assert.equal(background, 'rgb(218, 37, 29)')
}
async function scan(section) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  for (const { nodes, id } of violations)
    for (const n of nodes.slice(0, 2)) problems.push([section, id, n.target, n.failureSummary])
}
async function fit() {
  const issue = await page.evaluate(() => {
    const clipped = [
      ...document.querySelectorAll(
        'h1,.stories,.cover-left,.stops,dialog[open],.article-heading,.reader,.next-story',
      ),
    ].filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 2)
    return document.documentElement.scrollWidth > innerWidth || clipped.length
      ? [location.hash, innerWidth, clipped.map((c) => c.className)]
      : null
  })
  if (issue) problems.push(issue)
}
async function photos() {
  await page.locator('#archive .text-link').click()
  const images = page.locator('#photo-grid img')
  assert.equal(await images.count(), 18)
  await images.evaluateAll((imgs) =>
    Promise.all(
      imgs.map((img) => {
        img.loading = 'eager'
        return img.decode()
      }),
    ),
  )
}
try {
  await page.goto(root)
  await page.locator('aside a[href="./transfer/"]').click()
  await page.locator('.cover').waitFor()
  assert.equal(page.url(), root + 'transfer/')
  assert.equal(await page.locator('.story').count(), 9)
  await scan('issue')
  for (const size of [1440, 1024, 768, 390, 320]) {
    await width(size)
    await checkRouteLabel('.cover')
    await checkRouteLabel('.story')
    for (const title of ['Red Rocket', 'Fine print', 'Last light']) {
      assert.equal((await page.locator('h1').textContent()).trim(), title + '.')
      await fit()
      await button('Next cover story').click()
    }
  }
  await button('Open menu').click()
  await page.locator('dialog [href="#stories"]').click()
  await page.locator('.filters button').last().click()
  assert.equal(await page.locator('.story').count(), 1)
  await page.locator('.story .bookmark').click()
  await page.reload()
  await button('Saved stories, 1').click()
  assert.match(await page.locator('.match').innerText(), /moon/)
  await fit()
  await page.locator('.match .bookmark').click()
  assert.equal(await page.locator('.match').count(), 0)
  await escape()
  await width(1440)
  await page.keyboard.press('/')
  const input = page.getByRole('searchbox')
  await input.fill('504')
  await checkRouteLabel('.match')
  await input.fill('trout lily')
  assert.equal(await page.locator('.match').count(), 1)
  await scan('search')
  await input.press('Enter')
  await page.locator('.reader').waitFor()
  assert.equal(page.url(), root + 'transfer/#story/chester')
  await page.locator('.reader-top a').click()
  await page.locator('.stories').waitFor()
  const urls = await page.locator('.story a').evaluateAll((links) => links.map((a) => a.href))
  assert.equal(new Set(urls).size, 9)
  for (const url of urls) {
    await page.goto(url)
    await page.locator('.reader[data-story="' + url.split('/').pop() + '"]').waitFor()
    if (url.endsWith('/king')) await checkRouteLabel('.reader')
    if (url.endsWith('/bus')) {
      assert.equal(await page.locator('.ttc-marker svg.ttc-route[viewBox="0 0 1000 375"]').count(), 3)
    }
    await page.waitForFunction(() =>
      document.title.startsWith(document.querySelector('h1').textContent.slice(0, -1)),
    )
    const body = await page.locator('.prose').allTextContents()
    assert.ok(body.join(' ').split(/\s+/).length > 120, url)
    assert.doesNotMatch(body.join(' '), /lorem|ipsum|consectetur/i)
    const citations = await page.locator('.sources a').evaluateAll((links) => links.map((a) => a.href))
    assert(citations.length >= 2 && citations.every((url) => url.startsWith('https://')))
    await page.locator('figure img').evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())))
    await fit()
    if (/king|bus|chester|broadview/.test(url)) await scan(url.split('#')[1])
    await width(320)
    await fit()
    await width(1440)
  }
  const next = await page.locator('.next-story').getAttribute('href')
  await page.locator('.next-story').click()
  await page.waitForURL(root + 'transfer/' + next)
  await page.locator('.masthead [href="#stations"]').click()
  await page.locator('.stops').waitFor()
  const stops = page.locator('.stops button')
  assert.equal(await stops.count(), 5)
  for (const stop of await stops.all()) {
    await stop.click()
    assert.equal(await page.locator('.station-info h3').innerText(), await stop.innerText())
    await page.locator('.station-info button').click()
    await page.locator('.lightbox img').evaluate((i) => i.decode())
    await escape()
  }
  await photos()
  await page.locator('#photo-grid button').first().click()
  const current = await page.locator('.lightbox strong').innerText()
  await page.keyboard.press('ArrowRight')
  assert.notEqual(await page.locator('.lightbox strong').innerText(), current)
  await scan('lightbox')
  await escape()
  await button('About').click()
  await page.getByText('Design and code', { exact: true }).click()
  assert.equal(
    await page.getByRole('link', { name: 'GitHub repository' }).getAttribute('href'),
    'https://github.com/dpappo/ttc-design-system',
  )
  await page.getByText('Photography credits', { exact: true }).click()
  assert.equal(await page.locator('.about li').count(), 18)
  await escape()
  await context.setOffline(true)
  await page.goto(pathToFileURL('release/TTC Design System.html').href)
  await page.locator('aside a[href="./Transfer.html"]').click()
  await page.locator('.cover').waitFor()
  await photos()
  await page.locator('.read').click()
  await page.locator('.reader').waitFor()
  await page.locator('footer a[href$="#overview"]').click()
  await page.locator('.overview-wall').waitFor()
  assert.deepEqual(problems, [])
  console.log(
    'Transfer verified across five widths, nine stories, five stations, 18 photos and offline navigation',
  )
} finally {
  if (problems.length) console.error(problems.slice(0, 10))
  await browser.close()
  server.httpServer.close()
}
