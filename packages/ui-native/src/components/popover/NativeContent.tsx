import type { ReactNode } from 'react'
import { Typography } from 'heroui-native/text'

/** 允许 Lego 的内容插槽直接传入字符串或数字。 */
export function NativeContent({ children }: { children?: ReactNode }) {
  return typeof children === 'string' || typeof children === 'number' ? (
    <Typography>{children}</Typography>
  ) : (
    <>{children}</>
  )
}
