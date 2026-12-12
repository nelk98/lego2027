import { Component, useEffect, useMemo, useState, type ComponentType, type Context, type ReactNode } from 'react'
import type { Settings } from './workbench-types.ts'

type Demo = { default: ComponentType; Settings?: Context<Settings> }

interface RenderMessage {
  type: 'lego-workbench-render'
  code: string | null
  revision: number
  settings: Settings
  dark: boolean
}

function report(revision: number, error?: unknown) {
  parent.postMessage(
    { type: 'lego-workbench-result', revision, error: error == null ? undefined : String(error) },
    location.origin
  )
}

function evaluate(code: string, modules: Record<string, unknown>): Demo {
  // 只有宿主创建的 opaque iframe 才能执行手写代码；可导入的模块均来自本地预览 bundle。
  if (window.origin !== 'null' || parent === window) throw new Error('请在组件演练场中运行示例。')
  const exports: Partial<Demo> = {}
  const resolve = (name: string) => {
    if (!Object.hasOwn(modules, name)) throw new Error('当前预览不支持导入 ' + name)
    return modules[name]
  }
  new Function('require', 'exports', code)(resolve, exports)
  if (!exports.default) throw new Error('示例需要默认导出 React 组件。')
  return exports as Demo
}

class RenderBoundary extends Component<
  { revision: number; children: ReactNode },
  { revision: number; error?: string }
> {
  state: { revision: number; error?: string } = { revision: this.props.revision }

  static getDerivedStateFromProps(props: { revision: number }, state: { revision: number }) {
    if (state.revision !== props.revision) return { revision: props.revision, error: undefined }
    return null
  }

  static getDerivedStateFromError(error: unknown) {
    return { error: String(error) }
  }

  componentDidCatch(error: unknown) {
    report(this.props.revision, error)
  }

  render() {
    return this.state.error ? <p role="alert">{this.state.error}</p> : this.props.children
  }
}

// React 的事件和 MemoryRouter 先处理交互；浏览器的默认跳转不能卸载预览运行时。
function keepPreviewPage(event: MouseEvent) {
  if (event.defaultPrevented) return
  const link = event.composedPath().find(node => node instanceof HTMLAnchorElement)
  if (!link?.hasAttribute('href')) return
  const currentPage = location.href.split('#')[0]
  if (link.href.includes('#') && link.href.split('#')[0] === currentPage) return
  event.preventDefault()
}

function keepPreviewForm(event: SubmitEvent) {
  event.preventDefault()
}

const initial: RenderMessage = { type: 'lego-workbench-render', code: null, revision: -1, settings: {}, dark: false }

export function LivePreview({
  modules,
  initialDemo,
  onTheme
}: {
  modules: Record<string, unknown>
  initialDemo?: Demo
  onTheme: (dark: boolean) => void
}) {
  const [request, setRequest] = useState(initial)
  const { code, settings, revision } = request
  useEffect(() => {
    function receive(event: MessageEvent<RenderMessage>) {
      if (event.source !== parent || event.origin !== location.origin || event.data?.type !== 'lego-workbench-render')
        return
      const next = event.data
      if ((next.code !== null && typeof next.code !== 'string') || !Number.isSafeInteger(next.revision)) return
      onTheme(next.dark)
      setRequest(previous => (next.revision > previous.revision ? next : previous))
    }
    window.addEventListener('message', receive)
    // React Aria 可以在根容器停止冒泡。把监听器也挂在同一容器，既能读到路由的
    // preventDefault，又能取消仍未处理的链接默认行为。body 接收 Portal 中的事件。
    const hosts = [document.getElementById('root')!, document.body]
    for (const host of hosts) {
      host.addEventListener('click', keepPreviewPage)
      host.addEventListener('submit', keepPreviewForm)
    }
    parent.postMessage({ type: 'lego-workbench-ready' }, location.origin)
    return () => {
      window.removeEventListener('message', receive)
      for (const host of hosts) {
        host.removeEventListener('click', keepPreviewPage)
        host.removeEventListener('submit', keepPreviewForm)
      }
    }
  }, [onTheme])

  const compiled = useMemo(() => {
    try {
      return { demo: code === null ? initialDemo : evaluate(code, modules) }
    } catch (error) {
      return { error: String(error) }
    }
  }, [code, initialDemo, modules])

  useEffect(() => {
    if (revision < 0) return
    if (compiled.error) report(revision, compiled.error)
    const onError = (event: ErrorEvent) => report(revision, event.error ?? event.message)
    const onRejection = (event: PromiseRejectionEvent) => report(revision, event.reason)
    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onRejection)
    return () => {
      window.removeEventListener('error', onError)
      window.removeEventListener('unhandledrejection', onRejection)
    }
  }, [revision, compiled])

  if (compiled.error) return <p role="alert">{compiled.error}</p>
  const demo = compiled.demo
  if (!demo) return null
  const content = demo.Settings ? (
    <demo.Settings.Provider value={settings}>
      <demo.default />
    </demo.Settings.Provider>
  ) : (
    <demo.default />
  )
  return (
    <RenderBoundary revision={revision}>
      <Committed revision={revision} />
      {content}
    </RenderBoundary>
  )
}

function Committed({ revision }: { revision: number }) {
  useEffect(() => {
    if (revision >= 0) report(revision)
  }, [revision])
  return null
}
