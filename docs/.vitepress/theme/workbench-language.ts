import ts from 'typescript'
import type { LanguageRequests, LanguageResults, WorkbenchTypeEnvironment } from './workbench-language-protocol.ts'

const entry = '/demo.tsx'
const preferences: ts.UserPreferences = {
  includeCompletionsForModuleExports: false,
  includeCompletionsWithInsertText: true,
  includeCompletionsWithSnippetText: false,
  jsxAttributeCompletionStyle: 'none'
}

// CodeMirror 用这些类别选择补全项图标，TS 的局部声明与成员种类更细。
const completionKinds: Record<string, string> = {
  const: 'constant',
  let: 'variable',
  var: 'variable',
  'local var': 'variable',
  parameter: 'variable',
  'local function': 'function',
  'local class': 'class',
  module: 'namespace',
  'enum member': 'constant',
  getter: 'property',
  setter: 'property',
  'JSX attribute': 'property',
  'type parameter': 'type',
  'primitive type': 'type'
}

const getText = (parts: ts.SymbolDisplayPart[] | undefined) => ts.displayPartsToString(parts)
function describe(info: ts.QuickInfo | ts.CompletionEntryDetails) {
  const docs = getText(info.documentation)
  const tags = (info.tags ?? []).map(tag => ('@' + tag.name + ' ' + getText(tag.text)).trimEnd())
  return { signature: getText(info.displayParts), documentation: [docs, ...tags].filter(Boolean).join('\n\n') }
}

export function createWorkbenchLanguage(environment: WorkbenchTypeEnvironment) {
  let code = ''
  let version = 0
  const snapshots = new Map<string, ts.IScriptSnapshot>()
  function update(source: string) {
    if (source === code) return
    code = source
    version++
    snapshots.delete(entry)
  }
  const read = (path: string) =>
    path === entry ? code : Object.hasOwn(environment.files, path) ? environment.files[path] : undefined
  const service = ts.createLanguageService({
    getCompilationSettings: () => ({
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      jsx: ts.JsxEmit.ReactJSX,
      strict: true,
      skipLibCheck: true,
      allowSyntheticDefaultImports: true,
      types: [],
      noLib: true
    }),
    getScriptFileNames: () => [entry, ...environment.libs],
    getScriptVersion: path => (path === entry ? String(version) : '0'),
    getProjectVersion: () => String(version),
    getScriptSnapshot(path) {
      const text = read(path)
      if (text === undefined) return
      const cached = snapshots.get(path)
      if (cached) return cached
      const snapshot = ts.ScriptSnapshot.fromString(text)
      snapshots.set(path, snapshot)
      return snapshot
    },
    getCurrentDirectory: () => '/',
    getDefaultLibFileName: () => '/lib/lib.d.ts',
    useCaseSensitiveFileNames: () => true,
    fileExists: path => read(path) !== undefined,
    readFile: read,
    resolveModuleNameLiterals(specifiers, importer) {
      const table = importer === entry ? environment.imports : environment.modules[importer]
      return specifiers.map(({ text }) => {
        const path = table && Object.hasOwn(table, text) ? table[text] : undefined
        return { resolvedModule: path ? { resolvedFileName: path, extension: ts.Extension.Dts } : undefined }
      })
    }
  })
  return {
    complete({ source, position }: LanguageRequests['complete']): LanguageResults['complete'] {
      update(source)
      const result = service.getCompletionsAtPosition(entry, position, preferences)
      if (!result?.entries.length) return null
      const span = result.optionalReplacementSpan
      const from =
        span?.start ?? position - (source.slice(0, position).match(/[\p{ID_Continue}$-]+$/u)?.[0].length ?? 0)
      const to = span ? span.start + span.length : position
      return {
        from,
        to,
        options: result.entries.map(item => ({
          label: item.name,
          type: completionKinds[item.kind] ?? item.kind,
          sortText: item.sortText,
          apply: item.insertText,
          ...(item.replacementSpan && {
            from: item.replacementSpan.start,
            to: item.replacementSpan.start + item.replacementSpan.length
          })
        }))
      }
    },
    details({ source, position, name }: LanguageRequests['details']): LanguageResults['details'] {
      update(source)
      const info = service.getCompletionEntryDetails(
        entry,
        position,
        name,
        undefined,
        undefined,
        preferences,
        undefined
      )
      return info ? { from: position, to: position, ...describe(info) } : null
    },
    hover({ source, position }: LanguageRequests['hover']): LanguageResults['hover'] {
      update(source)
      const info = service.getQuickInfoAtPosition(entry, position)
      if (!info) return null
      return { from: info.textSpan.start, to: info.textSpan.start + info.textSpan.length, ...describe(info) }
    },
    diagnostics({ source }: LanguageRequests['diagnostics']): LanguageResults['diagnostics'] {
      update(source)
      return service.getSemanticDiagnostics(entry).map(issue => ({
        from: issue.start ?? 0,
        to: (issue.start ?? 0) + (issue.length ?? 0),
        severity:
          issue.category === ts.DiagnosticCategory.Error
            ? 'error'
            : issue.category === ts.DiagnosticCategory.Warning
              ? 'warning'
              : 'info',
        message: 'TS' + issue.code + ' · ' + ts.flattenDiagnosticMessageText(issue.messageText, '\n')
      }))
    }
  }
}
