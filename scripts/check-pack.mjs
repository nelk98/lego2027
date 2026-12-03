import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, rmSync, existsSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve, sep } from 'node:path'
import ts from 'typescript'

const packages = resolve('packages')
const work = mkdtempSync(join(tmpdir(), 'lego-packs-'))
const json = path => JSON.parse(readFileSync(path, 'utf8'))
const paths = obj => (typeof obj === 'string' ? [obj] : Object.values(obj).flatMap(paths))

// TS 可能在声明文件中保留源码后缀。在解包目录做解析，避免仓内源码或 skipLibCheck 掩盖声明缺失。
function checkDeclarations(dist, packageDir) {
  const declarations = readdirSync(dist, { recursive: true }).filter(name => /\.d\.[cm]?ts$/.test(name))
  for (const name of declarations) {
    const file = join(dist, name)
    const { importedFiles } = ts.preProcessFile(readFileSync(file, 'utf8'))
    for (const { fileName: specifier } of importedFiles) {
      const local = /^\.\.?\//.test(specifier)
      if (!local && !/^react(?:\/|$)/.test(specifier)) continue
      // React 类型从本包安装的对等依赖环境解析，不继承工作区 tsconfig 的 paths 别名。
      const from = local ? file : join(packageDir, 'package.json')
      for (const mode of ['Bundler', 'NodeNext']) {
        const { resolvedModule } = ts.resolveModuleName(
          specifier,
          from,
          { moduleResolution: ts.ModuleResolutionKind[mode] },
          ts.sys,
          undefined,
          undefined,
          ts.ModuleKind.ESNext
        )
        const target = resolvedModule?.resolvedFileName
        if (!target || !/\.d\.[cm]?ts$/.test(target) || (local && !resolve(target).startsWith(dist + sep)))
          throw Error(`${file}: ${mode} cannot resolve packed declaration ${specifier}`)
      }
    }
  }
}

try {
  for (const pkg of readdirSync(packages)) {
    const dir = join(packages, pkg)
    const source = json(join(dir, 'package.json'))
    if (source.private) continue
    const dest = join(work, pkg)
    mkdirSync(dest)
    execFileSync('pnpm', ['pack', '--pack-destination', dest], { cwd: dir, stdio: 'pipe' })
    const archive = readdirSync(dest).find(f => f.endsWith('.tgz'))
    execFileSync('tar', ['-xzf', join(dest, archive), '-C', dest])
    const packed = json(join(dest, 'package', 'package.json'))
    if (JSON.stringify(Object.keys(source.exports).sort()) !== JSON.stringify(Object.keys(packed.exports).sort()))
      throw Error(pkg + ': public subpaths differ')
    for (const path of paths(packed.exports)) {
      if (!path.startsWith('./dist/') || !existsSync(join(dest, 'package', path)))
        throw Error(pkg + ': missing distribution entry ' + path)
    }
    if (existsSync(join(dest, 'package', 'src'))) throw Error(pkg + ': src included')
    checkDeclarations(join(dest, 'package', 'dist'), dir)
    if (JSON.stringify(packed.dependencies ?? {}).includes('workspace:'))
      throw Error(pkg + ': workspace dependency not replaced')
    console.log(packed.name + ' ✓ ' + Object.keys(packed.exports).join(', '))
  }
} finally {
  rmSync(work, { recursive: true, force: true })
}
