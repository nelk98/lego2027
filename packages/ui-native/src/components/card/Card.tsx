import { Card as NativeCard } from 'heroui-native/card'
import type { ReactNode } from 'react'
import type { SurfaceProps } from '../surface/Surface.tsx'
export interface CardProps extends SurfaceProps {
  title?: string
  description?: string
  header?: ReactNode
  footer?: ReactNode
}
export function Card({ title, description, header, footer, children, ...props }: CardProps) {
  return (
    <NativeCard {...props}>
      {header != null && <NativeCard.Header>{header}</NativeCard.Header>}
      {title && <NativeCard.Title accessibilityRole="header">{title}</NativeCard.Title>}
      {description && <NativeCard.Description>{description}</NativeCard.Description>}
      {children != null && <NativeCard.Body style={{ display: 'contents' }}>{children}</NativeCard.Body>}
      {footer != null && <NativeCard.Footer>{footer}</NativeCard.Footer>}
    </NativeCard>
  )
}
