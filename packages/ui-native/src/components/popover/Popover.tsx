import type { ComponentProps, ReactNode } from 'react'
import { ScrollView, type StyleProp, type ViewStyle } from 'react-native'
import { Popover as Hero, usePopover } from 'heroui-native/popover'
import { Button } from 'heroui-native/button'
import { ToastHost } from '../toast/ToastHost.ts'
import { NativeContent } from './NativeContent.tsx'
import { usePopoverContentRef } from './usePopoverContentRef.ts'

function Content(props: ComponentProps<typeof Hero.Content>) {
  const ref = usePopoverContentRef(usePopover())
  return <Hero.Content {...props} ref={ref} />
}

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

export function Popover({
  label,
  children,
  open,
  defaultOpen,
  disabled,
  onOpenChange,
  width = 280,
  placement = 'bottom',
  contentContainerStyle
}: PopoverProps) {
  return (
    <Hero
      presentation="popover"
      isOpen={open}
      isDefaultOpen={defaultOpen}
      isDisabled={disabled}
      onOpenChange={onOpenChange}
    >
      <Hero.Trigger asChild isDisabled={disabled}>
        <Button variant="secondary" accessibilityLabel={label} isDisabled={disabled} style={{ alignSelf: 'center' }}>
          {label}
        </Button>
      </Hero.Trigger>
      <Hero.Portal>
        <Hero.Overlay />
        <Content presentation="popover" width={width} placement={placement} align="center">
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={contentContainerStyle}>
            <ToastHost.Provider value={false}>
              <NativeContent>{children}</NativeContent>
            </ToastHost.Provider>
          </ScrollView>
        </Content>
      </Hero.Portal>
    </Hero>
  )
}
