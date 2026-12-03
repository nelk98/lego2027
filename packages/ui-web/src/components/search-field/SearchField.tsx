import { SearchField as Hero, type SearchFieldProps as NativeProps } from '@heroui/react/search-field'
import { Label } from '@heroui/react/label'
import { useControlConfig, useFieldVariant } from '../config-provider/context.ts'
import { Description } from '@heroui/react/description'
import { FieldError } from '@heroui/react/field-error'

export type SearchFieldProps = Omit<NativeProps, 'children'> & {
  children?: NativeProps['children']
  label?: string
  description?: string
  /** 非空错误会将字段标记为无效，并关联错误提示。 */
  error?: string
  disabled?: boolean
  placeholder?: string
}

function Root(props: SearchFieldProps) {
  const { label, description, error, disabled, placeholder, children, ...rest } = props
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
          {
            <Hero.Group>
              <Hero.SearchIcon />
              <Hero.Input placeholder={placeholder} />
              <Hero.ClearButton />
            </Hero.Group>
          }
          {description && <Description>{description}</Description>}
          {error && <FieldError>{error}</FieldError>}
        </>
      )}
    </Hero>
  )
}

export const SearchField: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero, { Root })
