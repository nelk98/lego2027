import { TextField as Hero, type TextFieldProps as NativeProps } from '@heroui/react/textfield'
import { Label } from '@heroui/react/label'
import { useControlConfig, useFieldVariant } from '../config-provider/context.ts'
import { Description } from '@heroui/react/description'
import { FieldError } from '@heroui/react/field-error'
import { Input } from '@heroui/react/input'
import { TextArea } from '@heroui/react/textarea'

export type TextFieldProps = Omit<NativeProps, 'children'> & {
  children?: NativeProps['children']
  label?: string
  description?: string
  /** 非空错误会将字段标记为无效，并关联错误提示。 */
  error?: string
  disabled?: boolean
  placeholder?: string
  multiline?: boolean
  rows?: number
}

function Root(props: TextFieldProps) {
  const { label, description, error, disabled, placeholder, children, multiline, rows, ...rest } = props
  const variant = useFieldVariant()
  const config = useControlConfig({ disabled: disabled ?? rest.isDisabled })
  return (
    <Hero
      {...rest}
      variant={rest.variant ?? variant}
      isDisabled={disabled ?? rest.isDisabled ?? (config.disabled || undefined)}
      isInvalid={error ? true : rest.isInvalid}
    >
      {children ?? (
        <>
          {label && <Label>{label}</Label>}
          {multiline ? <TextArea placeholder={placeholder} rows={rows} /> : <Input placeholder={placeholder} />}
          {description && <Description>{description}</Description>}
          {error && <FieldError>{error}</FieldError>}
        </>
      )}
    </Hero>
  )
}

export const TextField: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero, { Root })
