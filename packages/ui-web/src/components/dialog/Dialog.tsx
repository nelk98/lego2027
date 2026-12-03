import { Modal } from '@heroui/react/modal'
import { useId, type ReactNode } from 'react'
import { Button, type ButtonProps } from '../button/Button.tsx'

export interface DialogProps {
  title: string
  description?: string
  children?: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  triggerLabel?: string
  closeLabel?: string
  triggerVariant?: ButtonProps['variant']
  footer?: ReactNode
}

/** 触发按钮与对话框处在同一焦点上下文，关闭后自动将焦点还给触发按钮。 */
export function Dialog({
  title,
  description,
  children,
  open,
  defaultOpen,
  onOpenChange,
  triggerLabel = '打开弹窗',
  closeLabel = '关闭',
  triggerVariant,
  footer
}: DialogProps) {
  const descriptionId = useId()
  return (
    <Modal isOpen={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Button variant={triggerVariant}>{triggerLabel}</Button>
      <Modal.Backdrop>
        <Modal.Container placement="center" size="md">
          <Modal.Dialog aria-describedby={description ? descriptionId : undefined}>
            <Modal.Header>
              <Modal.Heading>{title}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              {description && <p id={descriptionId}>{description}</p>}
              {children}
            </Modal.Body>
            <Modal.Footer>
              {footer ?? (
                <Button variant="secondary" slot="close">
                  {closeLabel}
                </Button>
              )}
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  )
}
