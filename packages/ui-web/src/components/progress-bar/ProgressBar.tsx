import { ProgressBar as Hero, type ProgressBarProps as NativeProps } from '@heroui/react/progress-bar'
import { Label } from '@heroui/react/label'

export type ProgressBarProps = Omit<NativeProps, 'children'> & {
  children?: NativeProps['children']
  label?: string
  showValue?: boolean
}

function Root(props: ProgressBarProps) {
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

export const ProgressBar: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
