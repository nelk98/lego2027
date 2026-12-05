import { useImperativeHandle, useLayoutEffect, useRef, type ComponentPropsWithRef } from 'react'
import { OverlayScrollbars } from 'overlayscrollbars'

export interface ScrollViewProps extends Omit<ComponentPropsWithRef<'div'>, 'dangerouslySetInnerHTML'> {
  /** hover 在无悬停能力或区域内有焦点时保持显示。 */
  trigger?: 'always' | 'hover'
  /** 未指定的方向允许滚动，内容溢出时显示浮层滚动条。 */
  overflow?: { x?: 'scroll' | 'hidden'; y?: 'scroll' | 'hidden' }
  /** 距底部的像素数，默认 150。负数按 0 处理，非有限值使用默认值。 */
  lowerThreshold?: number
  /** 仅传入回调时检测。向下进入底部区间触发一次，离开后可再次触发。 */
  onScrollToLower?: () => void
}

/** className 和 style 设置外框，ref、事件和其他原生属性作用于实际滚动区。 */
export function ScrollView({
  ref,
  children,
  className,
  style,
  trigger = 'always',
  overflow,
  lowerThreshold = 150,
  onScrollToLower,
  onScroll,
  ...attrs
}: ScrollViewProps) {
  const host = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const last = useRef({ top: 0, fired: false })
  const x = overflow?.x ?? 'scroll'
  const y = overflow?.y ?? 'scroll'
  const enabled = !!onScrollToLower && y === 'scroll'
  const threshold = Number.isFinite(lowerThreshold) ? Math.max(0, lowerThreshold) : 150

  useLayoutEffect(() => {
    // 固定视口节点，避免库移动 React 管理的子节点。
    const os = OverlayScrollbars(
      { target: host.current!, elements: { viewport: viewport.current! } },
      { scrollbars: { clickScroll: 'instant' } }
    )
    return () => os.destroy()
  }, [])
  useLayoutEffect(() => {
    const el = host.current!
    const os = OverlayScrollbars(el)!
    const media = trigger === 'hover' ? window.matchMedia?.('(hover: hover)') : undefined
    const sync = () =>
      os.options({
        overflow: { x, y },
        scrollbars: { autoHide: media?.matches && !el.matches(':focus-within') ? 'leave' : 'never' }
      })
    sync()
    if (!media) return
    media.addEventListener('change', sync)
    el.addEventListener('focusin', sync)
    el.addEventListener('focusout', sync)
    return () => {
      media.removeEventListener('change', sync)
      el.removeEventListener('focusin', sync)
      el.removeEventListener('focusout', sync)
    }
  }, [trigger, x, y])

  useLayoutEffect(() => {
    if (enabled) last.current = { top: viewport.current!.scrollTop, fired: false }
  }, [enabled])
  useLayoutEffect(() => {
    if (!enabled) return
    const el = viewport.current!
    const rearm = () => {
      if (!last.current.fired) return
      const max = el.scrollHeight - el.clientHeight
      if (max <= 0 || max - el.scrollTop > threshold) last.current.fired = false
    }
    rearm()
    return OverlayScrollbars(host.current!)!.on('updated', rearm)
  }, [enabled, threshold])
  useImperativeHandle(ref, () => viewport.current!, [])

  return (
    <div ref={host} data-lego-scroll-view="" className={className} style={style}>
      <div
        ref={viewport}
        role="region"
        tabIndex={0}
        aria-label={attrs['aria-labelledby'] ? undefined : '滚动区域'}
        {...attrs}
        onScroll={
          !enabled
            ? onScroll
            : event => {
                const el = event.currentTarget
                const max = el.scrollHeight - el.clientHeight
                const top = Math.max(0, Math.min(max, el.scrollTop))
                const prev = last.current
                // 追加后可能先收到滚动事件，再收到尺寸通知。用最新高度重算旧位置是否已离开区间。
                const inside = max > 0 && max - top <= threshold
                const fired = prev.fired && max - prev.top <= threshold
                const notify = inside && !fired && top > prev.top
                last.current = { top, fired: inside && (fired || notify) }
                onScroll?.(event)
                if (notify) onScrollToLower?.()
              }
        }
      >
        {children}
      </div>
    </div>
  )
}
