import { copyFile, mkdir } from 'node:fs/promises'

const dir = new URL('../dist/', import.meta.url)
await mkdir(dir, { recursive: true })
for (const file of ['mobile.css', 'tokens.scss']) {
  await copyFile(new URL('../src/' + file, import.meta.url), new URL(file, dir))
}

// Include license texts for the styles bundled into the web distribution.
const { createRequire } = await import('node:module')
const { dirname, join } = await import('node:path')
const require = createRequire(import.meta.url)
const heroManifest = require.resolve('@heroui/styles/package.json')
const licenseDir = new URL('licenses/', dir)
await mkdir(licenseDir, { recursive: true })
for (const [name, path] of [
  ['heroui-styles', join(dirname(heroManifest), 'LICENSE')],
  ['tailwindcss', join(dirname(require.resolve('tailwindcss/package.json')), 'LICENSE')]
])
  await copyFile(path, new URL(name + '.txt', licenseDir))
