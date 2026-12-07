import { ModalPanel, type PanelProps } from '../dialog/ModalPanel.tsx'

export type BottomSheetProps = PanelProps

/** 从底部滑入的模态面板。内容超过可用高度时支持滚动。 */
export function BottomSheet(props: BottomSheetProps) {
  return <ModalPanel {...props} sheet />
}
