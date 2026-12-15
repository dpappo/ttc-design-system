import { execFileSync } from 'node:child_process'
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'

// Resolve ttc-ui through its public package exports, including its generated declarations.
const root = 'node_modules/.cache/samples'
const pkg = root + '/node_modules/ttc-ui'
mkdirSync(pkg, { recursive: true })
execFileSync('tar', ['-xzf', 'public/ttc-ui-1.2.0.tgz', '-C', pkg, '--strip-components=1'])
writeFileSync(
  root + '/manual.tsx',
  `import { ManualGraphic, SignExample, plates, signTypes, faceSizes, mapSchedule, modules } from 'ttc-ui/manual'
export const sample = <><ManualGraphic code="G-04-A001" /><ManualGraphic code="A-20-049" symbolOnly /><SignExample name="jane" />{modules[0][0]}{faceSizes["C-01-001"][0]}{mapSchedule[0][1]}{plates['G-01-A007'][0]}{signTypes['C-14'][0]}</>`,
)
const files = readdirSync(root).filter((name) => name.endsWith('.tsx'))
assert.equal(files.length, 25)
writeFileSync(
  root + '/tsconfig.json',
  JSON.stringify({
    compilerOptions: {
      moduleResolution: 'bundler',
      target: 'ES2022',
      module: 'esnext',
      jsx: 'react-jsx',
      strict: true,
      noEmit: true,
      types: ['vite/client'],
    },
    include: ['*.tsx'],
  }),
)
execFileSync('node_modules/.bin/tsc', ['-p', root], { stdio: 'inherit' })
console.log('Type checked ' + files.length + ' code examples against the packaged declarations')
