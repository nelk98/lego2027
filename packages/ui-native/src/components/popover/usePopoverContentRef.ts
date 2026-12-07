import { useEffect, useRef } from 'react'
import { Platform, useWindowDimensions, type LayoutRectangle, type View } from 'react-native'

interface PopoverLayout {
  contentLayout: LayoutRectangle | null
  triggerPosition: object | null
  setContentLayout: (layout: LayoutRectangle | null) => void
}

export function usePopoverContentRef({ contentLayout, triggerPosition, setContentLayout }: PopoverLayout) {
  const ref = useRef<View>(null)
  const { height } = useWindowDimensions()
  useEffect(() => {
    if (Platform.OS !== 'web' || !triggerPosition || !contentLayout || contentLayout.y < height) return
    // RN Web 的 ResizeObserver 只报告尺寸变化。官方浮层从屏外移到锚点后，
    // 尺寸相同时需要补报新坐标，官方才能启动入场动画并启用点击。
    let active = true
    const frame = requestAnimationFrame(() => {
      ref.current?.measure((x, y) => {
        if (active && y !== contentLayout.y) setContentLayout({ ...contentLayout, x, y })
      })
    })
    return () => {
      active = false
      cancelAnimationFrame(frame)
    }
  }, [height, triggerPosition, contentLayout, setContentLayout])
  return ref
}
