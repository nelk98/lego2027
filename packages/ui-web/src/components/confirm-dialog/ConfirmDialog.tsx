import { Button } from '../button/Button.tsx'
import { Dialog, type DialogProps } from '../dialog/Dialog.tsx'

export interface ConfirmDialogProps
  extends Pick<DialogProps, 'title' | 'description' | 'triggerLabel' | 'open' | 'onOpenChange'> {
  onConfirm: () => void
  confirmLabel?: string
  cancelLabel?: string
}

/** 适用于同步确认操作。取消或按 Escape 只关闭窗口，确认按钮同时调用 onConfirm。 */
export function ConfirmDialog({
  onConfirm,
  confirmLabel = '确定',
  cancelLabel = '取消',
  ...props
}: ConfirmDialogProps) {
  return (
    <Dialog
      {...props}
      triggerVariant="secondary"
      footer={
        <>
          <Button variant="secondary" slot="close">
            {cancelLabel}
          </Button>
          <Button slot="close" onPress={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    />
  )
}
