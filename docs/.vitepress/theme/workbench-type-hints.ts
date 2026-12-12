import {
  autocompletion,
  insertCompletionText,
  pickedCompletion,
  type Completion,
  type CompletionSource
} from '@codemirror/autocomplete'
import { hoverTooltip, type EditorView, type Rect } from '@codemirror/view'
import type {
  EditorTypeInfo,
  LanguageRequests,
  LanguageResponse,
  LanguageResults
} from './workbench-language-protocol.ts'

export type WorkbenchPlatform = 'web' | 'native'
export type HintStatus = 'idle' | 'loading' | 'ready' | 'failed'

function description(info: EditorTypeInfo) {
  const dom = document.createElement('div')
  dom.className = 'bench-type-info'
  const signature = document.createElement('code')
  signature.textContent = info.signature
  dom.append(signature)
  if (info.documentation) {
    const note = document.createElement('div')
    note.textContent = info.documentation
    dom.append(note)
  }
  return dom
}

// 小屏将详情放在候选列表上下方，两者都可阅读和点击。
function positionInfo(_view: EditorView, list: Rect, option: Rect, info: Rect, space: Rect) {
  const left = list.left - space.left
  const right = space.right - list.right
  const gap = 5
  const side = Math.max(left, right)
  if (side >= 230) {
    const onRight = right >= Math.min(info.right - info.left, 340) + gap || right >= left
    const anchor = onRight ? 'left' : 'right'
    const top = Math.max(space.top, Math.min(option.top, space.bottom - (info.bottom - info.top))) - list.top
    return { style: `${anchor}:calc(100% + ${gap}px);top:${top}px;max-width:${(onRight ? right : left) - gap}px` }
  }
  const below = space.bottom - list.bottom
  const above = list.top - space.top
  const anchor = below >= info.bottom - info.top + gap || below >= above ? 'top' : 'bottom'
  const width = Math.min(340, space.right - space.left - 2)
  const x = Math.max(space.left - list.left, Math.min(0, space.right - list.left - width))
  return {
    style: `left:${x}px;${anchor}:calc(100% + ${gap}px);max-width:${width}px;max-height:${Math.max(0, Math.max(below, above) - gap)}px;overflow:auto`
  }
}

// 一个编辑器对应一个 Worker。离开组件页时释放语言服务，迟到的回复不会写回新草稿。
export function createTypeHints(platform: WorkbenchPlatform, onStatus: (status: HintStatus) => void) {
  let worker: Worker | undefined
  let serial = 0
  let ready: Promise<boolean> | undefined
  const pending = new Map<number, (reply?: LanguageResponse) => void>()

  function stop() {
    worker?.terminate()
    worker = undefined
    for (const finish of pending.values()) finish()
    pending.clear()
  }

  function send<K extends keyof LanguageRequests>(kind: K, payload: LanguageRequests[K]): Promise<LanguageResults[K]> {
    const id = ++serial
    return new Promise((resolve, reject) => {
      pending.set(id, reply => {
        if (reply?.kind === kind) resolve(reply.result as LanguageResults[K])
        else reject(new Error(reply?.kind === 'error' ? reply.error : '类型服务已关闭'))
      })
      worker!.postMessage({ id, kind, ...payload })
    })
  }

  function start() {
    stop()
    onStatus('loading')
    try {
      const instance = new Worker(new URL('./workbench-language.worker.ts', import.meta.url), { type: 'module' })
      worker = instance
      const fail = () => {
        if (worker !== instance) return
        stop()
        onStatus('failed')
      }
      instance.onerror = fail
      instance.onmessageerror = fail
      instance.onmessage = ({ data }: MessageEvent<LanguageResponse>) => {
        const finish = pending.get(data.id)
        pending.delete(data.id)
        finish?.(data)
      }
      const url = new URL(import.meta.env.BASE_URL + 'workbench-types/' + platform + '.json', location.href).href
      ready = send('init', { url }).then(
        () => {
          if (worker !== instance) return false
          onStatus('ready')
          return true
        },
        () => {
          fail()
          return false
        }
      )
    } catch {
      stop()
      ready = Promise.resolve(false)
      onStatus('failed')
    }
  }

  // 滚动到示例时仅挂载编辑器。首次编辑、请求候选或悬停查询才下载对应平台的类型声明。
  function activate() {
    if (!ready) start()
  }

  async function query<K extends Exclude<keyof LanguageRequests, 'init'>>(kind: K, payload: LanguageRequests[K]) {
    activate()
    const instance = worker
    if (!instance || !(await ready) || instance !== worker) return null
    return send(kind, payload).catch(() => null)
  }

  const complete: CompletionSource = async context => {
    const source = context.state.doc.toString()
    const position = context.pos
    const result = await query('complete', { source, position })
    if (!result || context.aborted) return null
    const options = result.options.map(
      (entry): Completion => ({
        label: entry.label,
        type: entry.type,
        sortText: entry.sortText,
        apply:
          entry.from === undefined && entry.to === undefined
            ? entry.apply
            : (view, completion, from, to) => {
                const start = from + ((entry.from ?? result.from) - result.from)
                const end = to + ((entry.to ?? result.to) - result.to)
                view.dispatch({
                  ...insertCompletionText(view.state, entry.apply ?? entry.label, start, end),
                  annotations: pickedCompletion.of(completion)
                })
              },
        info: async () => {
          const info = await query('details', { source, position, name: entry.label })
          if (!info || (!info.documentation && info.signature.replace(/^["']|["']$/g, '') === entry.label)) return null
          return description(info)
        }
      })
    )
    return { from: result.from, to: result.to, options, validFor: /^[\p{ID_Continue}$-]*$/u }
  }

  const hover = hoverTooltip(async (view, position) => {
    const doc = view.state.doc
    const info = await query('hover', { source: doc.toString(), position })
    if (!info || doc !== view.state.doc) return null
    return { pos: info.from, end: info.to, create: () => ({ dom: description(info) }) }
  })

  return {
    activate,
    extensions: [autocompletion({ override: [complete], positionInfo }), hover],
    diagnostics: (source: string) => query('diagnostics', { source }),
    retry: start,
    dispose() {
      stop()
      ready = Promise.resolve(false)
    }
  }
}
