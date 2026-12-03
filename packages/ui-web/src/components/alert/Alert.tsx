import { Alert as Hero, type AlertProps as NativeProps } from '@heroui/react/alert'
import type { ReactNode } from 'react'

export type AlertProps = Omit<NativeProps, 'children' | 'title' | 'description'> & {
  children?: NativeProps['children']
  title?: ReactNode
  description?: ReactNode
}

function Root(props: AlertProps) {
  const { title, description, children, ...rest } = props
  if (title == null && description == null) return <Hero {...rest}>{children}</Hero>
  return (
    <Hero {...rest}>
      <Hero.Indicator />
      <Hero.Content>
        {title != null && <Hero.Title>{title}</Hero.Title>}
        {description != null && <Hero.Description>{description}</Hero.Description>}
        {children}
      </Hero.Content>
    </Hero>
  )
}

export const Alert: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
