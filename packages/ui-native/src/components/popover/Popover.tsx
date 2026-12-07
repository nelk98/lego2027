import { usePresence } from './usePresence.ts'
import { useLayoutEffect, useCallback, useRef, useState, type ReactNode } from 'react'
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
  type StyleProp
} from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { ToastHost } from '../toast/ToastViewport.tsx'
import { Body, Chevron, useValue } from './controls.tsx'

export interface PopoverProps {
  width?: number
  placement?: 'top' | 'bottom'
  contentContainerStyle?: StyleProp<ViewStyle>
  label: string
  children?: ReactNode
  open?: boolean
  defaultOpen?: boolean
  disabled?: boolean
  onOpenChange?: (open: boolean) => void
}

/** 内容优先显示在触发器下方，空间较小时翻转到上方并限制高度。 */
export function Popover(props: PopoverProps) {
  return <AnchoredPopup {...props} appearance="popover" />
}

export function AnchoredPopup({
  label,
  children,
  open,
  defaultOpen = false,
  disabled,
  onOpenChange,
  width: preferredWidth,
  placement = 'bottom',
  appearance,
  triggerText,
  placeholder,
  contentContainerStyle
}: PopoverProps & {
  appearance: 'select' | 'menu' | 'popover'
  triggerText?: string
  placeholder?: boolean
}) {
  const [visible, setVisible] = useValue(open, defaultOpen, onOpenChange)
  const c = useNativeColors()
  const trigger = useRef<View>(null)
  const viewport = useRef<View>(null)
  const [bounds, setBounds] = useState<{
    x: number
    y: number
    height: number
    width: number
    screenHeight: number
    screenWidth: number
  }>()
  const { progress, present } = usePresence(visible && !!bounds, 'popup')
  // Modal 与触发器可能有不同的窗口原点。两个位置都用窗口坐标测量。
  const measure = useCallback(() => {
    viewport.current?.measureInWindow((left, top, screenWidth, screenHeight) => {
      trigger.current?.measureInWindow((x, y, width, height) =>
        setBounds({ x: x - left, y: y - top, width, height, screenWidth, screenHeight })
      )
    })
  }, [])
  useLayoutEffect(() => {
    if (!visible && !present) setBounds(undefined)
  }, [visible, present])
  const close = () => {
    if (visible) setVisible(false)
  }
  const gap = 8
  const idealWidth =
    preferredWidth ?? (appearance === 'select' ? bounds?.width : appearance === 'menu' ? 260 : 280) ?? 220
  const width = bounds ? Math.max(1, Math.min(bounds.screenWidth - 2 * gap, idealWidth)) : idealWidth
  const above = bounds ? bounds.y - gap * 2 : 0
  const below = bounds ? bounds.screenHeight - bounds.y - bounds.height - gap * 2 : 0
  const flip = placement === 'top' ? above >= 180 || above > below : below < 180 && above > below
  const field = appearance === 'select'
  return (
    <>
      <Pressable
        ref={trigger}
        collapsable={false}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ expanded: visible, disabled }}
        disabled={disabled}
        onPress={() => setVisible(true)}
        style={({ pressed }) => [
          styles.trigger,
          field
            ? [styles.field, { backgroundColor: c.field, boxShadow: c.surfaceShadow }]
            : [styles.pill, { backgroundColor: c.defaultFill }],
          { opacity: disabled ? 0.5 : pressed ? 0.75 : 1 }
        ]}
      >
        <Text
          style={[
            styles.triggerText,
            {
              color: field ? (placeholder ? c.muted : c.text) : c.accentSoftForeground,
              fontWeight: field ? '400' : '500'
            }
          ]}
        >
          {triggerText ?? label}
        </Text>
        {field && <Chevron direction={visible ? 'up' : 'down'} color={c.muted} />}
      </Pressable>
      {(visible || present) && (
        <Modal visible transparent animationType="none" onRequestClose={close} onShow={measure}>
          <View
            ref={viewport}
            collapsable={false}
            style={styles.viewport}
            onLayout={measure}
            pointerEvents={visible ? 'auto' : 'none'}
            importantForAccessibility={visible ? 'auto' : 'no-hide-descendants'}
            accessibilityElementsHidden={!visible}
          >
            <Pressable
              onPress={close}
              accessibilityRole="button"
              accessibilityLabel="关闭弹层"
              style={StyleSheet.absoluteFill}
            />
            {bounds && (
              <Animated.View
                accessibilityViewIsModal
                onAccessibilityEscape={close}
                style={[
                  styles.popup,
                  {
                    opacity: progress,
                    transform: [
                      { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [flip ? gap : -gap, 0] }) },
                      { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.97, 1] }) }
                    ],
                    width,
                    backgroundColor: c.overlay,
                    boxShadow: c.overlayShadow,
                    left: Math.max(
                      gap,
                      Math.min(bounds.x + (bounds.width - width) / 2, bounds.screenWidth - width - gap)
                    ),
                    maxHeight: Math.max(1, flip ? above : below),
                    ...(flip
                      ? { bottom: Math.max(gap, bounds.screenHeight - bounds.y + gap) }
                      : { top: Math.max(gap, bounds.y + bounds.height + gap) })
                  }
                ]}
              >
                <ScrollView
                  keyboardShouldPersistTaps="handled"
                  contentContainerStyle={[styles[appearance], contentContainerStyle]}
                >
                  <ToastHost.Provider value={undefined}>
                    <Body>{children}</Body>
                  </ToastHost.Provider>
                </ScrollView>
              </Animated.View>
            )}
          </View>
        </Modal>
      )}
    </>
  )
}
const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 48
  },
  triggerText: { fontSize: 16, lineHeight: 24, flexShrink: 1 },
  field: { borderRadius: 14 },
  pill: { alignSelf: 'center', borderRadius: 999 },
  viewport: { flex: 1 },
  popup: { position: 'absolute', borderRadius: 24 },
  menu: { paddingHorizontal: 6, paddingVertical: 12 },
  popover: { paddingHorizontal: 16, paddingVertical: 12 },
  select: { padding: 12 }
})
