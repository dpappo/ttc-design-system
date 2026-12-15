import { writeFileSync, copyFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const run = (cmd, ...args) => execFileSync(cmd, args, { stdio: 'inherit' })
run('node_modules/.bin/tsc', '-p', 'tsconfig.kit.json')
const { tokens } = await import('../.kit/tokens.js')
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
  version: '1.0.0',
  description: 'Independent Toronto transit components and design tokens for React',
  type: 'module',
  main: './index.js',
  types: './index.d.ts',
  sideEffects: ['*.css'],
  exports: {
    '.': { types: './index.d.ts', import: './index.js' },
    './styles.css': './styles.css',
    './tokens.css': './tokens.css',
    './tokens.json': './tokens.json',
  },
  dependencies: { '@phosphor-icons/react': '^2.1.10' },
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
