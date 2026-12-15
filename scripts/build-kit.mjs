import { writeFileSync, copyFileSync, readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { zipSync, strToU8 } from 'fflate'
import { execFileSync } from 'node:child_process'
const run = (cmd, ...args) => execFileSync(cmd, args, { stdio: 'inherit' })
run('node_modules/.bin/tsc', '-p', 'tsconfig.kit.json')
const { tokens } = await import('../.kit/tokens.js')
const { plates, ManualGraphic, faceSizes, modules, mapSchedule, signTypes, signExamples, SignExample } =
  await import('../.kit/manual.js')
writeFileSync('public/graphics.json', JSON.stringify({ ...plates, ...signExamples }))
const graphics = {}
const index = {}
for (const [code, [name, page]] of Object.entries(plates)) {
  const file = code.slice(0, 4) + '/' + code + '.svg'
  const svg = renderToStaticMarkup(createElement(ManualGraphic, { code, size: 256 }))
  graphics[file] = strToU8(svg)
  const symbol = code.startsWith('A-20-') ? 'room-symbols/' + code + '.svg' : undefined
  if (symbol)
    graphics[symbol] = strToU8(
      renderToStaticMarkup(createElement(ManualGraphic, { code, size: 256, symbolOnly: true })),
    )
  index[code] = {
    symbol,
    heightWidthMm: faceSizes[code],
    name,
    page,
    file,
    source:
      'https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf#page=' +
      page,
  }
}
for (const name of Object.keys(signExamples)) {
  graphics['examples/' + name + '.svg'] = strToU8(
    renderToStaticMarkup(createElement(SignExample, { name, size: 900 })),
  )
}
graphics['index.json'] = strToU8(JSON.stringify(index, null, 2))
graphics['modules.json'] = strToU8(JSON.stringify(modules))
graphics['map-schedule.json'] = strToU8(JSON.stringify(mapSchedule, null, 2))
graphics['sign-types.json'] = strToU8(JSON.stringify(signTypes, null, 2))
for (const name of ['C-13-001.png', 'C-14-001.png'])
  graphics['references/' + name] = readFileSync('public/' + name)
graphics['README.md'] = readFileSync('library/README.md')
writeFileSync('public/ttc-graphics.zip', zipSync(graphics))
const declarations = []
for (const [set, prefix, unit] of [
  ['palette', '', ''],
  ['semantic', '', ''],
  ['spacing', 'space-', 'px'],
  ['typography', 'font-', ''],
  ['tileColours', 'tile-', ''],
]) {
  for (const [key, value] of Object.entries(tokens[set])) {
    const name = key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())
    declarations.push('  --ttc-' + prefix + name + ': ' + value + unit + ';')
  }
}
writeFileSync('library/tokens.css', ':root {\n' + declarations.join('\n') + '\n}\n')
writeFileSync('public/tokens.json', JSON.stringify(tokens, null, 2) + '\n')
for (const f of ['Station.ttf', 'OFL.txt', 'styles.css', 'tokens.css', 'README.md'])
  copyFileSync('library/' + f, '.kit/' + f)
copyFileSync('public/tokens.json', '.kit/tokens.json')
copyFileSync('library/tokens.css', 'public/tokens.css')
const manifest = {
  name: 'ttc-ui',
  version: '1.2.0',
  description: 'Independent Toronto transit components and design tokens for React',
  type: 'module',
  main: './index.js',
  types: './index.d.ts',
  sideEffects: ['*.css'],
  exports: {
    '.': { types: './index.d.ts', import: './index.js' },
    './manual': { types: './manual.d.ts', import: './manual.js' },
    './styles.css': './styles.css',
    './tokens.css': './tokens.css',
    './tokens.json': './tokens.json',
  },
  peerDependencies: { react: '^18.2.0 || ^19.0.0' },
  private: true,
}
writeFileSync('.kit/package.json', JSON.stringify(manifest, null, 2))
run(
  'npm',
  'pack',
  './.kit',
  '--pack-destination',
  'public',
  '--ignore-scripts',
  '--cache',
  'node_modules/.cache/pack',
  '--silent',
)
