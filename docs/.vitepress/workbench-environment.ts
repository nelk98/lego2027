import { mkdirSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import type { WorkbenchTypeEnvironment } from './theme/workbench-language-protocol.ts'

const docs = fileURLToPath(new URL('../', import.meta.url))
type Platform = 'web' | 'native'

// 从两种沙箱实际注册的 modules 取可导入模块；部分导出的图标只保留注册过的名称。
function previewModules(platform: Platform) {
  const file = join(docs, platform === 'web' ? '.vitepress/web-preview/main.tsx' : 'native/preview.tsx')
  const source = ts.createSourceFile(file, ts.sys.readFile(file)!, ts.ScriptTarget.Latest, true)
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue
    for (const declaration of statement.declarationList.declarations) {
      if (
        declaration.name.getText(source) !== 'modules' ||
        !declaration.initializer ||
        !ts.isObjectLiteralExpression(declaration.initializer)
      )
        continue
      return declaration.initializer.properties.map(property => {
        if (!ts.isPropertyAssignment(property)) throw new Error('预览模块应显式登记')
        const name = property.name
        if (!ts.isStringLiteral(name) && !ts.isIdentifier(name)) throw new Error('预览模块名称应为常量')
        const subset = ts.isObjectLiteralExpression(property.initializer)
          ? property.initializer.properties.map(member => member.name!.getText(source))
          : undefined
        return { name: name.text, subset }
      })
    }
  }
  throw new Error('找不到预览模块表 ' + platform)
}

/** 只分发平台公开声明及其实际依赖。物理路径留在构建端，Worker 直接查表解析模块。 */
export function buildWorkbenchEnvironment(platform: Platform): WorkbenchTypeEnvironment {
  const directory = platform === 'native' ? join(docs, 'native') : docs
  const config = join(directory, 'tsconfig.json')
  const { config: json } = ts.readConfigFile(config, ts.sys.readFile)
  const { options } = ts.parseJsonConfigFileContent(json, ts.sys, directory)
  Object.assign(options, {
    noEmit: false,
    declaration: true,
    emitDeclarationOnly: true,
    declarationMap: false,
    types: [],
    outDir: '/workbench-declarations'
  })
  const cache = ts.createModuleResolutionCache(directory, path => path, options)
  const resolveModule = (name: string, from: string) =>
    ts.resolveModuleName(name, from, options, ts.sys, cache).resolvedModule?.resolvedFileName
  const entry = join(directory, 'demo.tsx')
  const inputs = previewModules(platform).map(({ name, subset }) => {
    const path = resolveModule(name, entry)
    if (!path) throw new Error('找不到演练场类型 ' + name)
    return { name, path, subset }
  })
  const rootNames = inputs.map(input => input.path)
  // 以工作区源文件为根，避免 tsc 将通过包名解析的 Lego 文件视为外部库并跳过声明输出。
  const program = ts.createProgram(rootNames, options)
  const sourceFiles = program.getSourceFiles().filter(file => !file.isDeclarationFile)
  const emitter = ts.createProgram({
    rootNames: [...rootNames, ...sourceFiles.map(file => file.fileName)],
    options,
    oldProgram: program
  })
  const subsets = new Map(
    inputs.filter(input => input.subset).map(input => [ts.sys.realpath!(input.path), new Set(input.subset)])
  )
  const environment: WorkbenchTypeEnvironment = { files: {}, modules: {}, imports: {}, libs: [] }
  const ids = new Map<string, string>()
  const globals = new Set<string>()
  function include(path: string): string {
    path = ts.sys.realpath!(path)
    const known = ids.get(path)
    if (known) return known
    const id = '/types/' + ids.size + '.d.ts'
    ids.set(path, id)
    let text: string | undefined
    if (/\.d\.[cm]?ts$/i.test(path)) text = ts.sys.readFile(path)
    else {
      const source = emitter.getSourceFile(path)
      if (source)
        emitter.emit(
          source,
          (name, content) => {
            if (/\.d\.[cm]?ts$/.test(name)) text = content
          },
          undefined,
          true
        )
    }
    if (text === undefined) throw new Error('无法生成类型声明 ' + path)
    const selected = subsets.get(path)
    if (selected) {
      const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true)
      text = source.statements
        .filter(
          statement =>
            ts.isExportDeclaration(statement) &&
            statement.exportClause &&
            ts.isNamedExports(statement.exportClause) &&
            statement.exportClause.elements.some(item => selected.has(item.name.text))
        )
        .map(statement => statement.getText(source))
        .join('\n')
    }
    const info = ts.preProcessFile(text)
    const refs = new Set<string>()
    for (const ref of info.referencedFiles) refs.add(resolve(dirname(path), ref.fileName))
    for (const ref of info.libReferenceDirectives) refs.add(join(libDir, 'lib.' + ref.fileName.toLowerCase() + '.d.ts'))
    for (const ref of info.typeReferenceDirectives) {
      const type = ts.resolveTypeReferenceDirective(ref.fileName, path, options, ts.sys).resolvedTypeReferenceDirective
        ?.resolvedFileName
      if (type) refs.add(type)
    }
    // 扁平虚拟路径不能沿用三斜线引用。把对应全局声明登记为根文件，并去掉物理目录提示。
    for (const reference of refs) globals.add(include(reference))
    text = text.replace(/^\s*\/\/\/\s*<reference\b[^\n]*$/gm, '').replace(/^\/\/# sourceMappingURL=.*$/gm, '')
    const edges: Record<string, string> = {}
    for (const name of new Set(info.importedFiles.map(file => file.fileName))) {
      const resolved = resolveModule(name, path)
      if (!resolved || !/\.[cm]?tsx?$/.test(resolved)) continue
      edges[name] = include(resolved)
    }
    environment.files[id] = text
    if (Object.keys(edges).length) environment.modules[id] = edges
    return id
  }
  const libDir = dirname(ts.getDefaultLibFilePath(options))
  for (const lib of options.lib ?? [basename(ts.getDefaultLibFilePath(options))])
    globals.add(include(join(libDir, lib)))
  for (const input of inputs) environment.imports[input.name] = include(input.path)
  environment.libs = [...globals]
  return environment
}

export function exportWorkbenchEnvironments(outDir: string) {
  const directory = join(outDir, 'workbench-types')
  mkdirSync(directory, { recursive: true })
  for (const platform of ['web', 'native'] as const)
    writeFileSync(join(directory, platform + '.json'), JSON.stringify(buildWorkbenchEnvironment(platform)))
}
