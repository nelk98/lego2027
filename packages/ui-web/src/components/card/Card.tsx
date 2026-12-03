import { Card as Hero, type CardProps as NativeProps } from '@heroui/react/card'
import type { ReactNode } from 'react'

export type CardProps = Omit<NativeProps, 'children' | 'title' | 'description' | 'footer'> & {
  children?: NativeProps['children']
  title?: ReactNode
  description?: ReactNode
  footer?: ReactNode
}

function Root(props: CardProps) {
  const { title, description, footer, children, ...rest } = props
  if (title == null && description == null && footer == null) return <Hero {...rest}>{children}</Hero>
  return (
    <Hero {...rest}>
      {(title != null || description != null) && (
        <Hero.Header>
          {title != null && <Hero.Title>{title}</Hero.Title>}
          {description != null && <Hero.Description>{description}</Hero.Description>}
        </Hero.Header>
      )}
      <Hero.Content>{children}</Hero.Content>
      {footer != null && <Hero.Footer>{footer}</Hero.Footer>}
    </Hero>
  )
}

export const Card: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
