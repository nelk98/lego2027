import { useEffect, useMemo, useRef, useState } from 'react'
import type { Settings } from './workbench-types.ts'
import type * as SourceTools from './workbench-source.ts'

type Tools = typeof SourceTools & { Editor: typeof import('./WorkbenchEditor.tsx').WorkbenchEditor }
export type Inspection = ReturnType<Tools['inspectSource']>
export type FramePreview = { code: string | null; settings: Settings; revision: number }

export function useWorkbenchDraft(original: string, component: string, pkg: string, initialInspection: Inspection) {
  const [tools, setTools] = useState<Tools>()
  // base 保存最近手写的 TSX。面板修改单独传给已挂载的组件，并在展示源码时写入同一份草稿。
  const [base, setBase] = useState(original)
  const [settings, setSettings] = useState<Settings>({})
  const [inspection, setInspection] = useState(initialInspection)
  const [preview, setPreview] = useState<FramePreview>({ code: null, settings: {}, revision: 0 })
  const [compileError, setCompileError] = useState('')
  const [loadingError, setLoadingError] = useState('')
  const [pending, setPending] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const changedFields = Object.keys(settings).length > 0

  useEffect(() => {
    let current = true
    setLoadingError('')
    Promise.all([import('./workbench-source.ts'), import('./WorkbenchEditor.tsx')]).then(
      ([compiler, { WorkbenchEditor }]) => {
        if (current) setTools({ ...compiler, Editor: WorkbenchEditor })
      },
      () => {
        if (current) setLoadingError('代码编辑器加载失败，请刷新页面重试。')
      }
    )
    return () => {
      current = false
    }
  }, [])
  useEffect(() => () => clearTimeout(timer.current), [])

  const source = useMemo(
    () => (tools && changedFields ? tools.writeFields(base, component, pkg, settings) : base),
    [tools, changedFields, base, component, pkg, settings]
  )

  function applySettings(next: Settings) {
    setSettings(next)
    setPreview(previous => ({ ...previous, revision: previous.revision + 1, settings: next }))
  }

  function reset() {
    clearTimeout(timer.current)
    setBase(original)
    setSettings({})
    setInspection(initialInspection)
    setCompileError('')
    setPending(false)
    setPreview(previous => ({ code: null, settings: {}, revision: previous.revision + 1 }))
  }

  function edit(next: string) {
    if (!tools) return
    clearTimeout(timer.current)
    if (next === original) return reset()
    setBase(next)
    setSettings({})
    setCompileError('')
    setPending(true)
    timer.current = setTimeout(() => {
      try {
        const inspected = tools.inspectSource(next, component, pkg)
        const code = tools.compileSource(next, component, pkg)
        setInspection(inspected)
        setPreview(previous => ({ code, settings: {}, revision: previous.revision + 1 }))
      } catch (error) {
        // 手写 JSX 尚未闭合时保留上次的字段值与面板位置，等下次解析成功后再同步。
        setCompileError(error instanceof Error ? error.message : String(error))
      } finally {
        setPending(false)
      }
    }, 300)
  }

  function changeField(name: string, value?: Settings[string]) {
    const next = { ...settings }
    if (value === undefined) delete next[name]
    else next[name] = value
    applySettings(next)
  }

  return {
    source,
    settings,
    inspection,
    preview,
    compileError,
    loadingError,
    pending,
    Editor: tools?.Editor,
    dirty: changedFields || base !== original,
    changedFields,
    edit,
    reset,
    changeField,
    resetFields: () => applySettings({})
  }
}
