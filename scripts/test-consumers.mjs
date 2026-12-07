// Rebuild the actual debug apps outside the source workspace, using only packed Lego dependencies.
import assert from 'node:assert/strict'
import {
  appendFileSync,
  cpSync,
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync
} from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { checkReactResolution } from './check-react-resolution.mjs'

const root = resolve('.')
const dir = mkdtempSync(join(tmpdir(), 'lego-consumers-'))
const run = (args, cwd = dir) =>
  execFileSync('pnpm', args, { cwd, stdio: 'inherit', env: { ...process.env, CI: 'true' } })
const write = (path, obj) => writeFileSync(path, JSON.stringify(obj, null, 2))

function checkPackedNativeStyles(nativeApp) {
  const host = createRequire(join(nativeApp, 'package.json'))
  const installed = realpathSync(join(nativeApp, 'node_modules/@lego/ui-native'))
  const stylesheet = host.resolve('@lego/ui-native/styles.css')
  assert.equal(stylesheet, join(installed, 'dist/styles.css'))
  const css = readFileSync(stylesheet, 'utf8')
  assert.match(css, /^@import\s+['"]heroui-native\/styles['"];/m)
  const upstreamCss = createRequire(stylesheet).resolve('heroui-native/styles')
  assert.ok(readFileSync(upstreamCss, 'utf8').length, 'Missing published HeroUI CSS')
  // @source 相对发布的 CSS 解析；必须指向 tarball 内实际打包的组件 JavaScript。
  const sources = Array.from(css.matchAll(/^@source\s+['"]([^'"]+)['"];/gm), match =>
    resolve(dirname(stylesheet), match[1])
  )
  const components = join(installed, 'dist/components')
  assert.ok(
    sources.includes(components) && existsSync(join(components, 'button/Button.js')),
    'Missing packed component scan source'
  )
}

try {
  const overrides = {}
  for (const pkg of readdirSync(join(root, 'packages'))) {
    const cwd = join(root, 'packages', pkg)
    const config = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'))
    if (config.private) continue
    const dest = join(dir, 'artifacts', pkg)
    mkdirSync(dest, { recursive: true })
    run(['pack', '--pack-destination', dest], cwd)
    overrides[config.name] =
      'file:' +
      join(
        dest,
        readdirSync(dest).find(file => file.endsWith('.tgz'))
      )
  }
  cpSync(join(root, 'apps'), join(dir, 'apps'), {
    recursive: true,
    filter: path => !/(?:^|\/)(?:node_modules|dist(?:[-/].*)?|\.swc|\.temp|\.cache|\.expo)$/.test(path)
  })
  cpSync(join(root, 'tsconfig.base.json'), join(dir, 'tsconfig.base.json'))
  cpSync(join(root, 'scripts/native-metro.cjs'), join(dir, 'scripts/native-metro.cjs'))
  for (const app of ['web', 'mobile', 'native']) {
    const path = join(dir, 'apps', app, 'package.json')
    const pkg = JSON.parse(readFileSync(path, 'utf8'))
    for (const section of ['dependencies', 'devDependencies'])
      for (const name of Object.keys(pkg[section] ?? {})) if (name in overrides) pkg[section][name] = overrides[name]
    if (app === 'web') {
      // 独立项目同时编译文档示例，图标只用于示例。
      const docs = JSON.parse(readFileSync(join(root, 'docs/package.json'), 'utf8'))
      pkg.devDependencies['@gravity-ui/icons'] = docs.devDependencies['@gravity-ui/icons']
    }
    write(path, pkg)
  }
  // 在独立消费端编译并打包文档示例，校验发布包的类型和运行时导出。
  const webSrc = join(dir, 'apps/web/src')
  cpSync(join(root, 'docs/web'), join(webSrc, 'examples'), { recursive: true })
  const nativeApp = join(dir, 'apps/native')
  const nativeDocs = join(root, 'docs/native')
  // 只引入组件示例；文档站 preview.tsx 是浏览器专用入口。
  const nativeExamples = readdirSync(nativeDocs).filter(name => existsSync(join(nativeDocs, name, 'demo.tsx')))
  assert.ok(nativeExamples.length, 'Missing native documentation examples')
  const nativeExports = nativeExamples.map((name, index) => {
    cpSync(join(nativeDocs, name), join(nativeApp, 'src/examples', name), { recursive: true })
    return `export { default as example${index} } from './examples/${name}/demo.tsx'`
  })
  writeFileSync(join(nativeApp, 'src/packed-examples.ts'), nativeExports.join('\n'))
  appendFileSync(
    join(nativeApp, 'index.ts'),
    "\nimport * as examples from './src/packed-examples.ts'\nObject.assign(globalThis, { examples })\n"
  )
  const entry = join(webSrc, 'main.tsx')
  writeFileSync(
    entry,
    readFileSync(entry, 'utf8') + "\nObject.assign(window, { examples: import.meta.glob('./examples/*/*.tsx') })\n"
  )
  const original = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  write(join(dir, 'package.json'), {
    name: 'lego-package-consumers',
    private: true,
    packageManager: original.packageManager,
    pnpm: { overrides }
  })
  const settings = readFileSync(join(root, 'pnpm-workspace.yaml'), 'utf8').replace(
    /^  - '(?:packages\/\*|docs(?:\/native)?)'\n/gm,
    ''
  )
  writeFileSync(join(dir, 'pnpm-workspace.yaml'), settings)
  run(['install', '--no-frozen-lockfile', '--prefer-offline'])
  checkReactResolution(dir)
  checkPackedNativeStyles(nativeApp)
  for (const [app, script] of [
    ['web', 'build'],
    ['mobile', 'build:h5'],
    ['mobile', 'build:weapp'],
    ['mobile', 'test:outputs'],
    ['native', 'typecheck'],
    ['native', 'bundle']
  ])
    run(['-C', join(dir, 'apps', app), script])
  if (!existsSync(join(dir, 'apps/mobile/.cache/build/weapp/app.json'))) throw Error('Missing mini-program build')
  const bundleDir = join(dir, 'apps/native/.cache/bundle')
  assert.ok(existsSync(join(nativeApp, '.cache/uniwind.d.ts')), 'Expo did not compile the Uniwind CSS entry')
  const metadata = JSON.parse(readFileSync(join(bundleDir, 'metadata.json'), 'utf8'))
  for (const platform of ['ios', 'android']) {
    const bundle = metadata.fileMetadata[platform]?.bundle
    if (!bundle || !existsSync(join(bundleDir, bundle))) throw Error('Missing native bundle for ' + platform)
    // 该主题变量只在 HeroUI CSS 中出现，能区分真正的样式编译与仅打入组件的类名。
    assert.ok(
      readFileSync(join(bundleDir, bundle)).includes('--color-overlay-foreground'),
      'Missing compiled HeroUI theme in ' + platform + ' bundle'
    )
  }
  if (process.env.LEGO_TEST_BROWSER === '1')
    execFileSync(process.execPath, [join(root, 'scripts/check-browser.mjs'), dir], { stdio: 'inherit' })
} finally {
  if (existsSync(dir)) rmSync(dir, { recursive: true, force: true })
}
