import { useContext, useEffect, useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Toast as Hero, useToast } from 'heroui-native/toast'
import { ToastHost } from './ToastHost.ts'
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

type VisibleToastProps = Omit<ToastProps, 'open' | 'duration'>

function FloatingToast({ title, description, icon, variant, placement, action, onOpenChange }: VisibleToastProps) {
  const { toast } = useToast()
  const latest = useRef({ toast, action, onOpenChange })
  useLayoutEffect(() => {
    latest.current = { toast, action, onOpenChange }
  }, [toast, action, onOpenChange])
  const label = action?.label ?? '关闭'
  useEffect(() => {
    let active = true
    let toastId: string | undefined
    // 等待本次提交完成，避免 StrictMode 的首次清理留下重复通知。
    void Promise.resolve().then(() => {
      if (!active) return
      toastId = latest.current.toast.show({
        label: title,
        description,
        icon,
        variant,
        placement: placement === 'bottom' ? 'bottom' : 'top',
        duration: 'persistent',
        actionLabel: label,
        onActionPress: () => {
          latest.current.action?.onPress()
          latest.current.onOpenChange(false)
        },
        onHide: () => {
          if (active) latest.current.onOpenChange(false)
        }
      })
    })
    return () => {
      active = false
      if (toastId) latest.current.toast.hide(toastId)
    }
  }, [title, description, icon, variant, placement, label])
  return null
}

function InlineToast({ title, description, icon, variant, action, onOpenChange }: VisibleToastProps) {
  const id = useId()
  const total = useSharedValue(1)
  const heights = useSharedValue<Record<string, number>>({})
  // 官方 Toast 的外层绝对定位，使用其测量的实际高度为行内通知保留空间。
  const layout = useAnimatedStyle(() => ({ height: heights.value[id] ?? 0 }))
  return (
    <Animated.View style={layout}>
      <Hero
        id={id}
        index={0}
        total={total}
        heights={heights}
        isAnimatedStyleActive={false}
        isSwipeable={false}
        variant={variant}
        show={() => id}
        hide={() => onOpenChange(false)}
        style={{ flexDirection: 'row', gap: 12 }}
      >
        {icon}
        <View accessibilityLiveRegion="polite" style={{ flex: 1 }}>
          <Hero.Title>{title}</Hero.Title>
          {description ? <Hero.Description>{description}</Hero.Description> : null}
        </View>
        {action ? (
          <Hero.Action
            onPress={() => {
              action.onPress()
              onOpenChange(false)
            }}
          >
            {action.label}
          </Hero.Action>
        ) : (
          <Hero.Close accessibilityLabel="关闭通知" />
        )}
      </Hero>
    </Animated.View>
  )
}

export function Toast({ open, duration = 4000, ...props }: ToastProps) {
  const hosted = useContext(ToastHost)
  const { title, description, onOpenChange } = props
  const close = useRef(onOpenChange)
  useLayoutEffect(() => {
    close.current = onOpenChange
  }, [onOpenChange])
  // 保持受控契约：到时请求关闭，由父组件提交 open 的新值。
  useEffect(() => {
    if (!open || duration <= 0 || !Number.isFinite(duration)) return
    const timer = setTimeout(() => close.current(false), duration)
    return () => clearTimeout(timer)
  }, [open, duration, title, description])
  if (!open) return null
  return hosted && props.placement !== 'inline' ? <FloatingToast {...props} /> : <InlineToast {...props} />
}
