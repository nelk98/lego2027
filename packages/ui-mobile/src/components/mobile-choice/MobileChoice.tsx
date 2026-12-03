import { Button } from '@tarojs/components'
import type { MobileChoiceProps } from '@lego/shared/mobile-controls'

/** 由父组件维护选中状态；点击可用选项后，通过 onChoose 请求更新。 */
export function MobileChoice({ label, selected = false, disabled = false, onChoose }: MobileChoiceProps) {
  return (
    <Button
      className={selected ? 'lego-choice lego-choice-selected' : 'lego-choice'}
      aria-pressed={selected}
      // H5 自定义元素会保留字符串属性 disabled="false"，省略它才能正确应用可用态样式。
      disabled={disabled || undefined}
      onClick={disabled ? undefined : onChoose}
    >
      {selected ? '✓ ' : ''}
      {label}
    </Button>
  )
}
