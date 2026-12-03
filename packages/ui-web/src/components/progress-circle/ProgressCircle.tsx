import { ProgressCircle as Hero, type ProgressCircleProps as NativeProps } from '@heroui/react/progress-circle'

export type ProgressCircleProps = Omit<NativeProps, 'children'> & { children?: NativeProps['children']; label?: string }

function Root(props: ProgressCircleProps) {
  const { children, label, ...rest } = props
  return (
    <Hero aria-label={label} {...rest}>
      {children ?? (
        <Hero.Track>
          <Hero.TrackCircle />
          <Hero.FillCircle />
        </Hero.Track>
      )}
    </Hero>
  )
}

export const ProgressCircle: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
