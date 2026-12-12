import { useEffect, useRef } from 'react'
import type { FramePreview } from './use-workbench-draft.ts'

export function WorkbenchFrame({
  slug,
  native,
  preview,
  onResult
}: {
  slug: string
  native: boolean
  preview: FramePreview
  onResult: (revision: number, error?: string) => void
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const target = frame.current?.contentWindow
    if (!target) return
    const send = () => {
      // allow-scripts 沙箱的接收源为 opaque。只向本组件持有的窗口发送本次草稿。
      target.postMessage(
        { type: 'lego-workbench-render', ...preview, dark: document.documentElement.classList.contains('dark') },
        '*'
      )
    }
    function receive(event: MessageEvent) {
      if (event.source !== target || event.origin !== 'null') return
      if (event.data?.type === 'lego-workbench-ready') send()
      if (event.data?.type === 'lego-workbench-result' && event.data.revision === preview.revision)
        onResult(preview.revision, typeof event.data.error === 'string' ? event.data.error : undefined)
    }
    const observer = new MutationObserver(send)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    window.addEventListener('message', receive)
    send()
    return () => {
      observer.disconnect()
      window.removeEventListener('message', receive)
    }
  }, [preview, onResult])
  return (
    <iframe
      ref={frame}
      className={native ? undefined : 'bench-web-frame'}
      sandbox="allow-scripts allow-forms"
      title={slug + (native ? ' 原生演练场' : ' Web 演练场')}
      src={
        import.meta.env.BASE_URL +
        (native ? 'native-preview.html?workbench=1&component=' + encodeURIComponent(slug) : 'web-preview.html')
      }
    />
  )
}
