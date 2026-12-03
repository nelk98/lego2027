/** 父组件维护选中状态。只有可操作的选项才触发 onChoose。 */
export interface MobileChoiceProps {
  label: string
  selected?: boolean
  disabled?: boolean
  onChoose?: () => void
}

/** 由宿主指定 children 类型，跨端的数据契约可以独立于视图框架使用。 */
export interface MobilePanelProps<TChildren> {
  title: string
  label?: string
  children?: TChildren
}
