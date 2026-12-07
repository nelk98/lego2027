import { useMemo, type ReactNode } from 'react'
import { ScopedVariables, useCSSVariable } from 'uniwind'

// 上游用这些 CSS 颜色做 JS 动画。浏览器返回的 color-mix() 需要先换算为 ColorKit 能读取的 RGBA。
const animationColors = [
  '--color-default-hover',
  '--color-accent-hover',
  '--color-danger-hover',
  '--color-danger-soft-hover',
  '--color-danger-soft'
]

export function PreviewColors({ children }: { children: ReactNode }) {
  const values = useCSSVariable(animationColors)
  const variables = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const context = canvas.getContext('2d', { willReadFrequently: true })
    const result: Record<string, string> = {}
    if (!context) return result
    values.forEach((value, index) => {
      if (typeof value !== 'string' || !value.startsWith('color-mix(') || !CSS.supports('color', value)) return
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = value
      context.fillRect(0, 0, 1, 1)
      const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
      result[animationColors[index]] = 'rgba(' + [red, green, blue, alpha / 255].join(',') + ')'
    })
    return result
  }, [values])
  return (
    <ScopedVariables variables={variables}>
      <>{children}</>
    </ScopedVariables>
  )
}
