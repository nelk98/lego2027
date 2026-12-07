import { usePresence } from '../popover/usePresence.ts'
import { useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import { Animated, AccessibilityInfo, Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { ToastHost } from './ToastViewport.tsx'

export interface ToastProps {
  open: boolean
  icon?: ReactNode
  title: string
  description?: string
  /** 主题 Provider 负责定位；自定义原生 Modal 中可用 inline 贴近内容展示。 */
  placement?: 'top' | 'bottom' | 'inline'
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
  /** 自动关闭的毫秒数，设为 0 可保留到手动关闭。默认 4000。 */
  duration?: number
  onOpenChange: (open: boolean) => void
  action?: { label: string; onPress: () => void }
}
/** 在主题视口展示通知。无视口时就地展示。标题、描述变化或重新打开会重新计时。 */
export function Toast({
  open,
  title,
  icon,
  description,
  duration = 4000,
  onOpenChange,
  action,
  placement = 'top',
  variant = 'default'
}: ToastProps) {
  const { present, progress } = usePresence(open, 'toast')
  const c = useNativeColors()
  const host = useContext(ToastHost)
  const id = useId()
  const titleColor = variant === 'default' ? c.text : variant === 'accent' ? c.accentSoftForeground : c[variant]
  const onChange = useRef(onOpenChange)
  useEffect(() => {
    onChange.current = onOpenChange
  }, [onOpenChange])
  useEffect(() => {
    if (!open) return
    // Android 由 live region 播报；iOS 需要主动公告。
    if (Platform.OS === 'ios')
      AccessibilityInfo.announceForAccessibility([title, description].filter(Boolean).join('，'))
  }, [open, title, description])
  useEffect(() => {
    if (!open || duration <= 0) return
    const timeout = setTimeout(() => onChange.current(false), duration)
    return () => clearTimeout(timeout)
  }, [duration, open, title, description])
  const content = useMemo(
    () => (
      <Animated.View
        pointerEvents={open ? 'auto' : 'none'}
        accessibilityElementsHidden={!open}
        importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
        style={[
          styles.toast,
          {
            backgroundColor: c.overlay,
            boxShadow: c.overlayShadow,
            opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1], extrapolate: 'clamp' }),
            transform: [
              {
                translateY: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [placement === 'bottom' ? 100 : -100, 0]
                })
              },
              { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.97, 1] }) }
            ]
          }
        ]}
      >
        {icon}
        <View accessibilityLiveRegion="polite" style={styles.body}>
          <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
          {description ? <Text style={{ color: c.muted, fontSize: 14, lineHeight: 20 }}>{description}</Text> : null}
        </View>
        {action && (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              action.onPress()
              onChange.current(false)
            }}
            style={[styles.action, { backgroundColor: c.defaultFill }]}
          >
            <Text style={{ color: c.accentInk }}>{action.label}</Text>
          </Pressable>
        )}
        {!action && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="关闭通知"
            onPress={() => onChange.current(false)}
            style={styles.action}
          >
            <Text style={{ color: c.muted }}>×</Text>
          </Pressable>
        )}
      </Animated.View>
    ),
    [title, description, action, c, titleColor, icon, open, placement, progress]
  )
  useLayoutEffect(() => {
    if (!present || placement === 'inline' || !host) return
    host(id, { placement, content })
  }, [host, present, placement, content, id])
  useLayoutEffect(() => {
    if (!present || placement === 'inline' || !host) return
    return () => host(id)
  }, [host, present, placement, id])
  return present && (!host || placement === 'inline') ? content : null
}
const styles = StyleSheet.create({
  toast: {
    borderRadius: 24,
    padding: 16,
    gap: 10,
    flexDirection: 'row',
    alignItems: 'center'
  },
  body: { flex: 1, gap: 3 },
  title: { fontSize: 16, lineHeight: 24, fontWeight: '500' },
  action: {
    borderRadius: 99,
    paddingHorizontal: 10,
    minHeight: 32,
    minWidth: 32,
    alignItems: 'center',
    justifyContent: 'center'
  }
})
