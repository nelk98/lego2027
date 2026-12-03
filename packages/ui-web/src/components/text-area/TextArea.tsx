import { TextArea as Hero, type TextAreaProps as NativeProps } from '@heroui/react/textarea'
import { TextFieldContext } from '@heroui/react/textfield'
import { useContext } from 'react'
import { useFieldVariant } from '../config-provider/context.ts'

export type TextAreaProps = NativeProps & {
  /** 直接返回文本，onChange 仍接收原生输入事件。 */
  onValueChange?: (value: string) => void
}
function Root({ onValueChange, onChange, variant, ...rest }: TextAreaProps) {
  const field = useContext(TextFieldContext)
  const surface = useFieldVariant()
  return (
    <Hero
      {...rest}
      variant={variant ?? field.variant ?? surface}
      onChange={event => {
        onValueChange?.(event.currentTarget.value)
        onChange?.(event)
      }}
    />
  )
}
export const TextArea: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
