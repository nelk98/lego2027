import { View, StyleSheet } from 'react-native'
import type { ReactNode } from 'react'
import { Surface, type SurfaceProps } from '../surface/Surface.tsx'
import { Text } from '../text/Text.tsx'
export interface CardProps extends SurfaceProps {
  title?: string
  description?: string
  header?: ReactNode
  footer?: ReactNode
}
export function Card({ title, description, header, footer, children, style, ...props }: CardProps) {
  return (
    <Surface {...props} style={style}>
      {header && <View style={styles.header}>{header}</View>}
      {title ? (
        <Text accessibilityRole="header" weight="medium" style={styles.title}>
          {title}
        </Text>
      ) : null}
      {description ? (
        <Text color="muted" style={styles.description}>
          {description}
        </Text>
      ) : null}
      {children}
      {footer}
    </Surface>
  )
}
const styles = StyleSheet.create({
  header: { alignItems: 'flex-start' },
  title: { fontSize: 18, lineHeight: 28 },
  description: { fontSize: 16, lineHeight: 24 }
})
