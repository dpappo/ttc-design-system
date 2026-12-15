import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { readdirSync } from 'node:fs'
import {
  StationTile,
  DirectionSign,
  stations,
  lines,
  tokens,
  tileColours,
  LineBadge,
} from '../.kit/index.js'

test('the download matches the library and all tile names render', () => {
  assert.deepEqual(JSON.parse(readFileSync('dist/tokens.json', 'utf8')), tokens)
  assert.equal(Object.keys(stations).length, 27)
  for (const [station, [field, trim]] of Object.entries(stations)) {
    const html = renderToStaticMarkup(createElement(StationTile, { station }))
    assert.ok(
      html.includes(station.toUpperCase()) &&
        html.includes(tileColours[field]) &&
        html.includes(tileColours[trim]),
    )
  }
})
test('all map services have a label and accessible smaller numerals', () => {
  assert.deepEqual(Object.keys(lines), ['1', '2', '4', '5', '6'])
  for (const line of Object.keys(lines).map(Number)) {
    const html = renderToStaticMarkup(createElement(LineBadge, { line, size: 24 }))
    assert.ok(html.includes('aria-label="Line ' + line + '"'))
    if (line === 2) assert.ok(html.includes('#007C35'))
  }
})
test('diagonal arrows follow the corresponding edge', () => {
  for (const arrow of ['down-left', 'up-right', 'up', 'down', 'right']) {
    const html = renderToStaticMarkup(
      createElement(DirectionSign, { line: 1, arrow, title: 'Northbound' }),
    )
    assert.ok(html.includes('data-end="' + arrow.includes('right') + '"'))
    assert.ok(html.includes('aria-label="Arrow pointing ' + arrow + '"'))
  }
})
test('the production JavaScript fits a 180 KiB compressed budget', () => {
  const size = readdirSync('dist/assets')
    .filter((f) => f.endsWith('.js'))
    .reduce((n, f) => n + gzipSync(readFileSync('dist/assets/' + f)).length, 0)
  assert.ok(size > 0 && size < 180 * 1024, 'Total JS gzip bytes: ' + size)
})
