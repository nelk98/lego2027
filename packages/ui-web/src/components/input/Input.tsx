import { Input as Hero, type InputProps as NativeProps } from '@heroui/react/input'
import { TextFieldContext } from '@heroui/react/textfield'
import { useContext } from 'react'
import { useFieldVariant } from '../config-provider/context.ts'

export type InputProps = NativeProps & {
  /** 直接返回文本，onChange 仍接收原生输入事件。 */
  onValueChange?: (value: string) => void
}
function Root({ onValueChange, onChange, variant, ...rest }: InputProps) {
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
export const Input: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
