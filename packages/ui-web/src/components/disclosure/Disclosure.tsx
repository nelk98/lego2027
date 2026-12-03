import { Disclosure as Hero, type DisclosureProps as NativeProps } from '@heroui/react/disclosure'
import type { ReactNode } from 'react'

export type DisclosureProps = Omit<NativeProps, 'children' | 'title'> & {
  children?: NativeProps['children']
  title?: string
}

function Root(props: DisclosureProps) {
  const { title, children, ...rest } = props
  if (title == null) return <Hero {...rest}>{children}</Hero>
  return (
    <Hero {...rest}>
      <Hero.Heading>
        <Hero.Trigger>
          {title}
          <Hero.Indicator />
        </Hero.Trigger>
      </Hero.Heading>
      <Hero.Content>
        <Hero.Body>{children as ReactNode}</Hero.Body>
      </Hero.Content>
    </Hero>
  )
}

export const Disclosure: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
