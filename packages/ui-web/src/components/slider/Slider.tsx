import { Slider as Hero, type SliderProps as NativeProps } from '@heroui/react/slider'
import { Label } from '@heroui/react/label'
import { useControlConfig } from '../config-provider/context.ts'

export type SliderProps = Omit<NativeProps, 'children'> & {
  children?: NativeProps['children']
  label?: string
  showValue?: boolean
  disabled?: boolean
}

function Root(props: SliderProps) {
  const { children, label, showValue = true, disabled, ...rest } = props
  const values = rest.value ?? rest.defaultValue
  const config = useControlConfig({ disabled: disabled ?? rest.isDisabled })
  return (
    <Hero {...rest} isDisabled={config.disabled}>
      {children ?? (
        <>
          {label && <Label>{label}</Label>}
          {showValue && <Hero.Output />}
          <Hero.Track>
            <Hero.Fill />
            {Array.from({ length: Array.isArray(values) ? values.length : 1 }, (_, i) => (
              <Hero.Thumb key={i} index={i} />
            ))}
          </Hero.Track>
        </>
      )}
    </Hero>
  )
}

export const Slider: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
