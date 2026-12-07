import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { checkReactResolution } from './check-react-resolution.mjs'

// CI runs this after standalone builds and before the full release build.
assert.ok(!existsSync('docs/dist'), 'Unexpected distribution directory in docs')
for (const group of ['apps', 'packages']) {
  for (const entry of readdirSync(group, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const dir = join(group, entry.name)
    assert.ok(!existsSync(join(dir, 'dist')), 'Unexpected distribution directory in ' + dir)
    if (group === 'packages') {
      const { exports: entries } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
      for (const path of Object.values(entries)) {
        assert.ok(path.startsWith('./src/') && existsSync(join(dir, path)), 'Invalid source entry in ' + dir)
      }
    }
  }
}

checkReactResolution(process.cwd())
