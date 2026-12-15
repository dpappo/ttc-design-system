import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { zipSync, strToU8 } from 'fflate'

const read = (path) => readFileSync('dist/' + path)
const toData = (name, type) => 'data:' + type + ';base64,' + read(name).toString('base64')
const mime = {
  'C-13-001.png': 'image/png',
  'C-14-001.png': 'image/png',
  'ttc.svg': 'image/svg+xml',
  'tokens.css': 'text/css',
  'tokens.json': 'application/json',
  'graphics.json': 'application/json',
  'ttc-graphics.zip': 'application/zip',
  'ttc-ui-1.2.0.tgz': 'application/gzip',
}
for (const image of readdirSync('dist/photos')) mime['photos/' + image] = 'image/webp'
const files = Object.fromEntries(Object.entries(mime).map(([key, type]) => [key, toData(key, type)]))
const assets = readdirSync('dist/assets')
const script = read('assets/' + assets.find((f) => f.endsWith('.js'))).toString()
const css = read('assets/' + assets.find((f) => f.endsWith('.css')))
  .toString()
  .replace(/(\.\/)?Station-[-\w]+\.ttf/, (name) => toData('assets/' + name.split('/').pop(), 'font/ttf'))
const licenses = ['react', 'react-dom', '@phosphor-icons/react'].map((n) =>
  readFileSync('node_modules/' + n + '/LICENSE', 'utf8'),
)
licenses.push(readFileSync('library/OFL.txt', 'utf8'))
const html = read('index.html')
  .toString()
  .replace(/<script[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + css + '</style>')
  .replace('./ttc.svg', () => files['ttc.svg'])
  .replace(
    '</body>',
    () =>
      '<script>window.TTC_FILES=' +
      JSON.stringify(files) +
      '</script>\n<script type="module">' +
      script.replaceAll(/<\/script/gi, '<\\/script') +
      '</script>\n</body>',
  )
  .replace('</head>', () => '<!--\n' + licenses.join('\n\n').replaceAll('--', '—') + '\n-->\n</head>')
mkdirSync('release', { recursive: true })
const name = 'TTC Design System.html'
writeFileSync('release/' + name, html)
const bundle = {
  [name]: strToU8(html),
  'ttc-ui-1.2.0.tgz': read('ttc-ui-1.2.0.tgz'),
  'tokens.json': read('tokens.json'),
  'ttc-graphics.zip': read('ttc-graphics.zip'),
  'tokens.css': read('tokens.css'),
  'README.md': readFileSync('library/README.md'),
}
for (const f of readdirSync('library')) bundle['source/' + f] = readFileSync('library/' + f)
writeFileSync('release/TTC Design System.zip', zipSync(bundle))
copyToSite()
function copyToSite() {
  writeFileSync('dist/ttc-design-system.zip', readFileSync('release/TTC Design System.zip'))
}
console.log('Wrote the offline guide and developer bundle in release/')
