import { useEffect, useRef } from 'react'
import { Button } from '@lego/ui-web'

/** 复现官网首次进入时的动效引导，关闭后仅在本浏览器记住。 */
export function Welcome() {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    try {
      if (localStorage.getItem('lego-theme-editor-welcome')) return
    } catch {
      /* 禁用存储时仍可查看引导。 */
    }
    ref.current?.showModal()
    ref.current?.focus({ preventScroll: true })
  }, [])
  return (
    <dialog
      ref={ref}
      className="theme-welcome"
      aria-labelledby="welcome-title"
      onClose={() => {
        try {
          localStorage.setItem('lego-theme-editor-welcome', '1')
        } catch {
          /* 无持久存储 */
        }
      }}
    >
      <div className="welcome-picture" aria-hidden="true">
        <div className="welcome-card">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <h2 id="welcome-title">为你的品牌定制 HeroUI v3</h2>
      <p>使用令牌系统自定义颜色、圆角与字体，让每个组件保持一致并可直接投入生产。</p>
      <p>更多功能与主题即将推出。</p>
      <Button block onPress={() => ref.current?.close()}>
        继续
      </Button>
    </dialog>
  )
}
