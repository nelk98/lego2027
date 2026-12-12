import { useEffect, useRef, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'
import './workbench-splitter.scss'

interface WorkbenchSplitterProps {
  axis: 'x' | 'y'
  /** 第一块面板占两块面板可用空间的百分比，不包含手柄和间距。 */
  value: number
  onChange: (percentage: number) => void
  min: number
  max: number
  controls: string
  label: string
}

export function WorkbenchSplitter({ axis, value, onChange, min, max, controls, label }: WorkbenchSplitterProps) {
  const stopDrag = useRef<(() => void) | null>(null)
  useEffect(() => () => stopDrag.current?.(), [axis, min, max])

  function resize(next: number) {
    onChange(Math.max(min, Math.min(max, Math.round(next * 10) / 10)))
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 10 : 1
    const rtl = axis === 'x' && getComputedStyle(event.currentTarget.parentElement!).direction === 'rtl'
    const increase = axis === 'y' ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight'
    const decrease = axis === 'y' ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft'
    switch (event.key) {
      case 'Home':
        resize(min)
        break
      case 'End':
        resize(max)
        break
      case increase:
        resize(value + step)
        break
      case decrease:
        resize(value - step)
        break
      default:
        return
    }
    event.preventDefault()
  }

  function startDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || stopDrag.current) return
    const handle = event.currentTarget
    const previous = handle.previousElementSibling
    const next = handle.nextElementSibling
    if (!previous || !next) return
    const dimension = axis === 'x' ? 'width' : 'height'
    const extent = previous.getBoundingClientRect()[dimension] + next.getBoundingClientRect()[dimension]
    if (!extent) return

    const doc = handle.ownerDocument
    const win = doc.defaultView!
    const rtl = axis === 'x' && win.getComputedStyle(handle.parentElement!).direction === 'rtl'
    const scale = (rtl ? -100 : 100) / extent
    const coordinate = axis === 'x' ? 'clientX' : 'clientY'
    const start = event[coordinate]
    const id = event.pointerId
    // 指针可能在浏览器切换文档时已经失效，此时无需安装拖拽监听。
    try {
      handle.setPointerCapture(id)
    } catch {
      return
    }
    const controller = new AbortController()
    const { signal } = controller
    // 跨过 Expo 等 iframe 时，指针事件会进入另一份文档。透明层只在本次拖拽期间接收事件。
    const shield = doc.createElement('div')
    shield.className = 'bench-splitter-shield'
    shield.dataset.axis = axis
    shield.setAttribute('aria-hidden', 'true')
    const modal = handle.closest<HTMLDialogElement>('dialog:modal')
    const overlayRoot = modal ?? doc.fullscreenElement ?? doc.body
    overlayRoot.appendChild(shield)
    handle.dataset.dragging = 'true'
    handle.focus({ preventScroll: true })
    event.preventDefault()

    function finish() {
      controller.abort()
      shield.remove()
      delete handle.dataset.dragging
      if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id)
      stopDrag.current = null
    }
    function move(pointer: PointerEvent) {
      if (pointer.pointerId === id) resize(value + (pointer[coordinate] - start) * scale)
    }
    function release(pointer: PointerEvent) {
      if (pointer.pointerId !== id) return
      move(pointer)
      finish()
    }
    function cancel(pointer: PointerEvent) {
      if (pointer.pointerId === id) finish()
    }
    stopDrag.current = finish
    doc.addEventListener('pointermove', move, { signal })
    doc.addEventListener('pointerup', release, { signal })
    doc.addEventListener('pointercancel', cancel, { signal })
    handle.addEventListener('lostpointercapture', cancel, { signal })
    modal?.addEventListener('close', finish, { signal })
    modal?.addEventListener('cancel', finish, { signal })
    doc.addEventListener('fullscreenchange', finish, { signal })
    win.addEventListener('blur', finish, { signal })
  }

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-label={label}
      aria-controls={controls}
      aria-orientation={axis === 'x' ? 'vertical' : 'horizontal'}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuetext={value + '%'}
      className="bench-splitter"
      data-axis={axis}
      onKeyDown={keyDown}
      onPointerDown={startDrag}
    />
  )
}
