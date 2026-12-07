import { ModalPanel, type PanelProps } from './ModalPanel.tsx'

export type DialogProps = PanelProps

/** 居中显示对话框。内容可滚动，返回键和遮罩可关闭。 */
export function Dialog(props: DialogProps) {
  return <ModalPanel {...props} />
}
