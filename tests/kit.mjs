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
    assert.ok(html.includes(lines[line].colour))
    assert.ok(html.includes(lines[line].ink))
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

import { unzipSync, strFromU8 } from 'fflate'
import { ManualGraphic, plates, signTypes, signExamples } from '../.kit/manual.js'
import { Arrow, Pictogram, arrowCodes, symbolCodes } from '../.kit/index.js'
import { core } from '../.kit/coreData.js'

test('all 600 numbered cells have matching standalone SVGs, lookup keys and page references', () => {
  const files = unzipSync(readFileSync('dist/ttc-graphics.zip'))
  const index = JSON.parse(strFromU8(files['index.json']))
  const publicDrawings = JSON.parse(readFileSync('dist/graphics.json', 'utf8'))
  const keys = Object.keys(plates)
  assert.equal(keys.length, 600)
  assert.equal(new Set(keys.map((id) => id.slice(0, 9))).size, 599)
  assert.equal(new Set(Object.values(plates).map(([, page]) => page)).size, 27)
  assert.deepEqual(Object.keys(index), keys)
  assert.deepEqual(publicDrawings, { ...plates, ...signExamples })
  for (const [family, count] of Object.entries({
    '01': 33,
    '02': 14,
    '03': 77,
    '04': 397,
    '06': 10,
    '07': 15,
    '08': 26,
    '09': 28,
  })) {
    assert.equal(keys.filter((k) => k.startsWith('G-' + family)).length, count)
  }
  for (const [code, { name, page, file, source }] of Object.entries(index)) {
    assert.equal(name, plates[code][0])
    assert.equal(page, plates[code][1])
    assert.ok(source.endsWith('#page=' + page))
    const svg = strFromU8(files[file])
    assert.equal(svg, renderToStaticMarkup(createElement(ManualGraphic, { code, size: 256 })))
    assert.match(svg, /<path /)
    assert.doesNotMatch(svg, /NaN|undefined|<image|<script|<text|href=/)
  }
  assert.match(plates['G-04-D128-car'][0], /Car/)
  assert.match(plates['G-04-D128-platform'][0], /Platform/)
  assert.throws(
    () => renderToStaticMarkup(createElement(ManualGraphic, { code: 'G-04-D128' })),
    RangeError,
  )
  assert.throws(
    () => renderToStaticMarkup(createElement(ManualGraphic, { code: 'constructor' })),
    RangeError,
  )
  assert.equal(Object.keys(signExamples).length, 15)
  assert.equal(Object.keys(signTypes).length, 75)
  assert.deepEqual(JSON.parse(strFromU8(files['sign-types.json'])), signTypes)
  assert.equal(Object.keys(files).filter((k) => k.endsWith('.svg')).length, 615)
})

test('all arrow paths and both surfaces of each paired pictogram use their source plates', () => {
  assert.equal(Object.keys(arrowCodes).length, 33)
  assert.equal(new Set(Object.values(arrowCodes)).size, 33)
  for (const [code, plate] of Object.entries(core)) assert.deepEqual(plate, plates[code])
  for (const [direction, num] of Object.entries(arrowCodes)) {
    const html = renderToStaticMarkup(createElement(Arrow, { direction }))
    for (const [, d] of plates['G-01-A' + num][4]) assert.ok(html.includes(d))
  }
  for (const [symbol, nums] of Object.entries(symbolCodes)) {
    for (const [idx, surface] of ['dark', 'light'].entries()) {
      const html = renderToStaticMarkup(createElement(Pictogram, { symbol, surface, size: 24 }))
      for (const [, d] of plates['G-04-' + nums[idx]][4]) assert.ok(html.includes(d))
      if (symbol === 'accessible') {
        assert.match(html, /fill="#0082C9"/)
        assert.match(html, /aria-label="Wheelchair accessible"/)
        assert.equal(html.match(/<path /g).length, 3 + idx)
      }
    }
  }
})
