// Rebuild the actual debug apps outside the source workspace, using only packed Lego dependencies.
import {
  statSync,
  cpSync,
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync
} from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { checkReactResolution } from './check-react-resolution.mjs'

const root = resolve('.')
const dir = mkdtempSync(join(tmpdir(), 'lego-consumers-'))
const run = (args, cwd = dir) =>
  execFileSync('pnpm', args, { cwd, stdio: 'inherit', env: { ...process.env, CI: 'true' } })
const write = (path, obj) => writeFileSync(path, JSON.stringify(obj, null, 2))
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
  cpSync(join(root, 'docs/native'), join(dir, 'apps/native/src/examples'), {
    recursive: true,
    filter: path => !path.endsWith('/node_modules') && (statSync(path).isDirectory() || path.endsWith('.tsx'))
  })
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
  const metadata = JSON.parse(readFileSync(join(bundleDir, 'metadata.json'), 'utf8'))
  for (const platform of ['ios', 'android']) {
    const bundle = metadata.fileMetadata[platform]?.bundle
    if (!bundle || !existsSync(join(bundleDir, bundle))) throw Error('Missing native bundle for ' + platform)
  }
  if (process.env.LEGO_TEST_BROWSER === '1')
    execFileSync(process.execPath, [join(root, 'scripts/check-browser.mjs'), dir], { stdio: 'inherit' })
} finally {
  if (existsSync(dir)) rmSync(dir, { recursive: true, force: true })
}
