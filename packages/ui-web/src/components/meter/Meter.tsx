import { Meter as Hero, type MeterProps as NativeProps } from '@heroui/react/meter'
import { Label } from '@heroui/react/label'

export type MeterProps = Omit<NativeProps, 'children'> & {
  children?: NativeProps['children']
  label?: string
  showValue?: boolean
}

function Root(props: MeterProps) {
  const { children, label, showValue = true, ...rest } = props
  return (
    <Hero {...rest}>
      {children ?? (
        <>
          {label && <Label>{label}</Label>}
          {showValue && <Hero.Output />}
          <Hero.Track>
            <Hero.Fill />
          </Hero.Track>
        </>
      )}
    </Hero>
  )
}

export const Meter: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
