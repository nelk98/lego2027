import { Badge as Hero, type BadgeProps as NativeProps } from '@heroui/react/badge'

export type BadgeProps = Omit<NativeProps, 'children' | 'count' | 'overflowCount' | 'showZero'> & {
  children?: NativeProps['children']
  count?: number
  overflowCount?: number
  showZero?: boolean
}

function Root(props: BadgeProps) {
  const { count, overflowCount, showZero, children, ...rest } = props
  if (count == null) return <Hero {...rest}>{children}</Hero>
  return (
    <Hero.Anchor>
      {children}
      {(count !== 0 || showZero) && (
        <Hero {...rest}>
          <Hero.Label>{count > (overflowCount ?? 99) ? String(overflowCount ?? 99) + '+' : count}</Hero.Label>
        </Hero>
      )}
    </Hero.Anchor>
  )
}

export const Badge: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
