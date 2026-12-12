import { useLayoutEffect, useRef, useState } from 'react'
import { Check, Copy, FileCode, ListUl } from '@gravity-ui/icons'
import { closeCompletion, startCompletion } from '@codemirror/autocomplete'
import { createTypeHints, type WorkbenchPlatform, type HintStatus } from './workbench-type-hints.ts'
import { basicSetup } from 'codemirror'
import { indentWithTab } from '@codemirror/commands'
import { javascript } from '@codemirror/lang-javascript'
import { indentUnit, syntaxHighlighting } from '@codemirror/language'
import { lintGutter, setDiagnostics } from '@codemirror/lint'
import { Annotation, Compartment, EditorState, Prec } from '@codemirror/state'
import { classHighlighter } from '@lezer/highlight'
import { oneDarkTheme } from '@codemirror/theme-one-dark'
import { EditorView, keymap, tooltips } from '@codemirror/view'
import './workbench-editor.scss'

const fromPanel = Annotation.define<boolean>()
const validity = new Compartment()
const appearance = new Compartment()
const theme = () => (document.documentElement.classList.contains('dark') ? oneDarkTheme : [])

function showCompletions(view: EditorView) {
  view.focus()
  view.dispatch({ effects: EditorView.scrollIntoView(view.state.selection.main.head, { yMargin: 64 }) })
  return startCompletion(view)
}

export function WorkbenchEditor({
  source,
  platform,
  onEdit,
  error,
  errorLine
}: {
  source: string
  platform: WorkbenchPlatform
  onEdit: (next: string) => void
  error: string
  errorLine?: number
}) {
  const host = useRef<HTMLDivElement>(null)
  const editor = useRef<EditorView | null>(null)
  const initial = useRef(source)
  const edit = useRef(onEdit)
  const [copied, setCopied] = useState('')
  const hints = useRef<ReturnType<typeof createTypeHints> | null>(null)
  const [hintStatus, setHintStatus] = useState<HintStatus>('idle')

  useLayoutEffect(() => {
    edit.current = onEdit
  }, [onEdit])
  useLayoutEffect(() => {
    const language = createTypeHints(platform, setHintStatus)
    hints.current = language
    // 弹窗进入浏览器顶层时，编辑器及所有浮层仍属于同一个 dialog。
    const dialog = host.current!.closest('dialog')
    const overlays = document.createElement('div')
    overlays.className = 'bench-editor-overlays'
    const overlayHost = dialog ?? document.body
    overlayHost.append(overlays)
    const view = new EditorView({
      parent: host.current!,
      doc: initial.current,
      extensions: [
        basicSetup,
        syntaxHighlighting(classHighlighter),
        Prec.high(
          keymap.of([
            { key: 'Ctrl-Space', run: showCompletions },
            { key: 'Escape', run: closeCompletion, stopPropagation: true }
          ])
        ),
        EditorView.domEventHandlers({ focus: () => language.activate() }),
        javascript({ typescript: true, jsx: true }),
        indentUnit.of('  '),
        EditorState.tabSize.of(2),
        keymap.of([indentWithTab]),
        EditorView.lineWrapping,
        lintGutter(),
        tooltips({
          parent: overlays,
          position: 'absolute',
          tooltipSpace() {
            const viewport = window.visualViewport
            const x = viewport?.offsetLeft ?? 0
            const y = viewport?.offsetTop ?? 0
            const right = x + (viewport?.width ?? document.documentElement.clientWidth)
            const bottom = y + (viewport?.height ?? document.documentElement.clientHeight)
            const bounds = dialog?.getBoundingClientRect()
            return {
              left: Math.max(x, bounds?.left ?? x) + 8,
              top: Math.max(y, bounds?.top ?? y) + 8,
              right: Math.min(right, bounds?.right ?? right) - 8,
              bottom: Math.min(bottom, bounds?.bottom ?? bottom) - 8
            }
          }
        }),
        language.extensions,
        appearance.of(theme()),
        validity.of([]),
        EditorView.contentAttributes.of({
          'aria-label': '示例代码',
          'aria-multiline': 'true',
          'aria-description': '按 Esc 再按 Tab 可离开编辑器。',
          spellcheck: 'false',
          autocapitalize: 'off'
        }),
        EditorView.updateListener.of(update => {
          if (update.docChanged && update.transactions.some(tr => tr.docChanged && !tr.annotation(fromPanel)))
            edit.current(update.state.doc.toString())
        })
      ]
    })
    editor.current = view
    const observer = new MutationObserver(() => view.dispatch({ effects: appearance.reconfigure(theme()) }))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      observer.disconnect()
      language.dispose()
      hints.current = null
      view.destroy()
      overlays.remove()
      editor.current = null
    }
  }, [platform])

  useLayoutEffect(() => {
    const view = editor.current!
    const current = view.state.doc
    if (current.toString() !== source)
      view.dispatch({ changes: { from: 0, to: current.length, insert: source }, annotations: fromPanel.of(true) })
    setCopied('')
  }, [source])

  useLayoutEffect(() => {
    const view = editor.current!
    const doc = view.state.doc
    const line = errorLine && doc.line(Math.min(Math.max(1, errorLine), doc.lines))
    function show(diagnostics: Parameters<typeof setDiagnostics>[1]) {
      view.dispatch(setDiagnostics(view.state, diagnostics), {
        effects: validity.reconfigure(
          EditorView.contentAttributes.of({
            'aria-invalid': diagnostics.some(d => d.severity === 'error') ? 'true' : 'false'
          })
        )
      })
    }
    if (line) {
      show([{ from: line.from, to: line.to, severity: 'error', message: error }])
      return
    }
    show([])
    if (hintStatus !== 'ready') return
    let current = true
    const timer = setTimeout(async () => {
      const diagnostics = await hints.current?.diagnostics(source)
      if (current && diagnostics && view.state.doc === doc) show(diagnostics)
    }, 450)
    return () => {
      current = false
      clearTimeout(timer)
    }
  }, [source, error, errorLine, hintStatus])

  function suggest() {
    if (hintStatus === 'failed') return hints.current?.retry()
    hints.current?.activate()
    const view = editor.current
    if (view) showCompletions(view)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(source)
      setCopied('已复制')
    } catch {
      const view = editor.current
      if (view) {
        view.dispatch({ selection: { anchor: 0, head: view.state.doc.length } })
        view.focus()
      }
      setCopied('已选中代码，请复制')
    }
  }

  return (
    <div className="bench-editor">
      <div className="bench-file">
        <span className="bench-filename">
          <FileCode aria-hidden="true" />
          demo.tsx
        </span>
        <div className="bench-editor-actions">
          <button
            type="button"
            onClick={suggest}
            disabled={hintStatus === 'loading'}
            title="在光标处显示类型补全（Ctrl+Space）"
          >
            <ListUl aria-hidden="true" />
            {hintStatus === 'failed' ? '重试类型提示' : hintStatus === 'loading' ? '正在加载类型…' : '类型提示'}
          </button>
          <button type="button" onClick={copy} aria-label="复制代码" title={copied || '复制代码'}>
            {copied === '已复制' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          </button>
          <span className="bench-copy-feedback" role="status">
            {copied}
          </span>
        </div>
      </div>
      <div ref={host} className="bench-code" />
    </div>
  )
}
