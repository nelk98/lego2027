import type { ReactNode } from 'react'
import { ScrollView, View, useWindowDimensions } from 'react-native'
import { Dialog } from 'heroui-native/dialog'
import { BottomSheet } from 'heroui-native/bottom-sheet'
import { NativeContent } from '../popover/NativeContent.tsx'
import { ToastHost } from '../toast/ToastHost.ts'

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
  icon,
  align = 'start',
  hideCloseButton = false,
  children,
  sheet = false
}: PanelProps & { sheet?: boolean }) {
  const Panel = sheet ? BottomSheet : Dialog
  const { height } = useWindowDimensions()
  const textAlign = align === 'center' ? 'center' : 'left'
  return (
    <Panel isOpen={open} onOpenChange={onOpenChange}>
      <Panel.Portal>
        <Panel.Overlay />
        <Panel.Content>
          <ScrollView keyboardShouldPersistTaps="handled" style={{ maxHeight: height * 0.8 }}>
            <ToastHost.Provider value={false}>
              {icon && (
                <View style={{ alignItems: align === 'center' ? 'center' : 'flex-start', marginBottom: 16 }}>
                  {icon}
                </View>
              )}
              <View style={{ gap: 6, marginBottom: children != null ? 32 : 0 }}>
                <Panel.Title style={{ textAlign, paddingEnd: !icon && !hideCloseButton ? 32 : 0 }}>{title}</Panel.Title>
                {description ? <Panel.Description style={{ textAlign }}>{description}</Panel.Description> : null}
              </View>
              <NativeContent>{children}</NativeContent>
            </ToastHost.Provider>
          </ScrollView>
          {!hideCloseButton && (
            <Panel.Close accessibilityLabel="关闭" variant="ghost" style={{ position: 'absolute', top: 12, end: 10 }} />
          )}
        </Panel.Content>
      </Panel.Portal>
    </Panel>
  )
}
