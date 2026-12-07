import { useImperativeHandle, useLayoutEffect, useRef, type RefObject, type ComponentPropsWithRef } from 'react'
import { OverlayScrollbars } from 'overlayscrollbars'

export interface ScrollViewProps extends Omit<ComponentPropsWithRef<'div'>, 'dangerouslySetInnerHTML'> {
  /** hover 在无悬停能力或区域内有焦点时保持显示。 */
  trigger?: 'always' | 'hover'
  /** 未指定的方向允许滚动，内容溢出时显示浮层滚动条。 */
  overflow?: { x?: 'scroll' | 'hidden'; y?: 'scroll' | 'hidden' }
  /** 滑块距对应容器边缘的像素数，默认 4。负数按 0 处理，非有限值使用默认值。 */
  offset?: number
  /** 距底部的像素数，默认 150。负数按 0 处理，非有限值使用默认值。 */
  lowerThreshold?: number
  /** 仅传入回调时检测。向下进入底部区间触发一次，离开后可再次触发。 */
  onScrollToLower?: () => void
}

/** 给已有滚动区挂载浮层滚动条。传入 document.body 时保留 window 滚动。 */
export interface AttachedScrollViewProps extends Pick<ScrollViewProps, 'trigger' | 'overflow' | 'offset'> {
  target: HTMLElement
  /** 浮层滚动条的挂载位置，默认由目标元素承载。 */
  scrollbarSlot?: HTMLElement
}

function useScrollbars(
  host: HTMLElement | RefObject<HTMLDivElement | null>,
  viewport: RefObject<HTMLDivElement | null> | undefined,
  trigger: ScrollViewProps['trigger'],
  overflow: ScrollViewProps['overflow'],
  offset: number | undefined,
  slot?: HTMLElement
) {
  const x = overflow?.x ?? 'scroll'
  const y = overflow?.y ?? 'scroll'
  useLayoutEffect(() => {
    const el = 'current' in host ? host.current! : host
    // 普通组件固定 React 视口，页面模式使用 body 以保留 window 的滚动与历史位置。
    const viewportElement = viewport?.current ?? (el === el.ownerDocument.body ? el : undefined)
    const os = OverlayScrollbars(
      { target: el, elements: { viewport: viewportElement }, scrollbars: { slot } },
      { scrollbars: { clickScroll: 'instant', theme: 'os-theme-dark lego-scrollbar' } }
    )
    return () => os.destroy()
  }, [host, viewport, slot])
  useLayoutEffect(() => {
    const el = 'current' in host ? host.current! : host
    const os = OverlayScrollbars(el)!
    const { scrollbarHorizontal, scrollbarVertical } = os.elements()
    for (const { scrollbar } of [scrollbarHorizontal, scrollbarVertical]) {
      if (offset !== undefined && Number.isFinite(offset)) {
        scrollbar.style.setProperty('--lego-scrollbar-offset', Math.max(0, offset) + 'px')
      } else {
        scrollbar.style.removeProperty('--lego-scrollbar-offset')
      }
    }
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
  }, [host, viewport, slot, trigger, x, y, offset])
}

function AttachedScrollView({ target, scrollbarSlot, trigger, overflow, offset }: AttachedScrollViewProps) {
  useScrollbars(target, undefined, trigger, overflow, offset, scrollbarSlot)
  return null
}

/** className 和 style 设置外框，ref、事件和其他原生属性作用于实际滚动区。 */
export function ScrollView(props: ScrollViewProps | AttachedScrollViewProps) {
  return 'target' in props ? <AttachedScrollView {...props} /> : <ContentScrollView {...props} />
}

/** className 和 style 设置外框，ref、事件和其他原生属性作用于实际滚动区。 */
function ContentScrollView({
  ref,
  children,
  className,
  style,
  trigger = 'always',
  overflow,
  offset,
  lowerThreshold = 150,
  onScrollToLower,
  onScroll,
  ...attrs
}: ScrollViewProps) {
  const host = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const last = useRef({ top: 0, fired: false })
  const y = overflow?.y ?? 'scroll'
  const enabled = !!onScrollToLower && y === 'scroll'
  const threshold = Number.isFinite(lowerThreshold) ? Math.max(0, lowerThreshold) : 150

  useScrollbars(host, viewport, trigger, overflow, offset)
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
