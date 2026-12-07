import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { useRef, type ReactNode } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { ToastHost } from '../toast/ToastViewport.tsx'
import { Body } from '../popover/controls.tsx'

export interface PanelProps {
  open: boolean
  /** 遮罩、关闭按钮、系统返回键请求关闭时调用，由调用方更新 open。 */
  onOpenChange: (open: boolean) => void
  /** 标题之前的图标或插图。 */
  icon?: ReactNode
  align?: 'start' | 'center'
  hideCloseButton?: boolean
  title: string
  description?: string
  children?: ReactNode
}

export function ModalPanel({
  open,
  onOpenChange,
  title,
  description,
  children,
  icon,
  align = 'start',
  hideCloseButton = false,
  sheet = false
}: PanelProps & { sheet?: boolean }) {
  const reduced = useReducedMotion()
  const dragStart = useRef(0)
  const c = useNativeColors()
  const close = () => onOpenChange(false)
  return (
    <Modal
      visible={open}
      transparent
      animationType={reduced ? 'none' : sheet ? 'slide' : 'fade'}
      onRequestClose={close}
    >
      <View style={[styles.screen, sheet && styles.bottom]}>
        <Pressable
          accessible={false}
          onPress={close}
          style={[StyleSheet.absoluteFill, { backgroundColor: c.backdrop }]}
        />
        <View
          accessibilityViewIsModal
          onAccessibilityEscape={close}
          style={[styles.panel, sheet && styles.sheet, { backgroundColor: c.overlay, boxShadow: c.overlayShadow }]}
        >
          {sheet && (
            <View
              accessible={false}
              style={styles.dragArea}
              onStartShouldSetResponder={() => true}
              onResponderGrant={event => {
                dragStart.current = event.nativeEvent.pageY
              }}
              onResponderRelease={event => {
                if (event.nativeEvent.pageY - dragStart.current >= 48) close()
              }}
            >
              <View style={[styles.handle, { backgroundColor: c.separator }]} />
            </View>
          )}
          {!hideCloseButton && (
            <Pressable
              accessibilityLabel="关闭"
              accessibilityRole="button"
              onPress={close}
              hitSlop={6}
              style={[styles.close, sheet && { top: 24 }]}
            >
              <Text style={[styles.closeText, { color: c.muted }]}>×</Text>
            </Pressable>
          )}
          <ScrollView bounces={false} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.body}>
            {icon && <View style={[styles.icon, align === 'center' && styles.center]}>{icon}</View>}
            <View style={[styles.header, align === 'center' && styles.center, !!children && { marginBottom: 32 }]}>
              <Text
                accessibilityRole="header"
                style={[
                  styles.title,
                  { color: c.text, textAlign: align === 'center' ? 'center' : 'left' },
                  !icon && !hideCloseButton && { paddingEnd: 32 }
                ]}
              >
                {title}
              </Text>
              {description ? (
                <Text
                  style={[styles.description, { color: c.muted, textAlign: align === 'center' ? 'center' : 'left' }]}
                >
                  {description}
                </Text>
              ) : null}
            </View>
            <ToastHost.Provider value={undefined}>
              <Body>{children}</Body>
            </ToastHost.Provider>
          </ScrollView>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  bottom: { justifyContent: 'flex-end', padding: 0 },
  panel: { width: '100%', maxWidth: 480, maxHeight: '90%', borderRadius: 24 },
  sheet: {
    maxWidth: 720,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingBottom: 14
  },
  close: {
    position: 'absolute',
    top: 12,
    end: 10,
    zIndex: 2,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  },
  closeText: { fontSize: 24, lineHeight: 28, fontWeight: '300' },
  center: { alignItems: 'center' },
  header: { gap: 6 },
  title: { fontSize: 18, lineHeight: 28, fontWeight: '500' },
  description: { fontSize: 16, lineHeight: 24 },
  body: { padding: 20 },
  icon: { marginBottom: 16 },
  dragArea: { height: 22, justifyContent: 'center', alignItems: 'center' },
  handle: { width: 32, height: 4, borderRadius: 4 }
})
