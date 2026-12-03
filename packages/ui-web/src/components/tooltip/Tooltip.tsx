import type { ReactNode } from 'react'
import { Tooltip as Hero, type TooltipProps as NativeProps } from '@heroui/react/tooltip'
import type { TooltipContentProps } from '@heroui/react/tooltip'
type HeroPlacement = TooltipContentProps['placement']

export type TooltipProps = Omit<NativeProps, 'children' | 'content' | 'placement'> & {
  children?: NativeProps['children']
  content?: ReactNode
  placement?: HeroPlacement
}

function Root(props: TooltipProps) {
  const { content, placement, children, ...rest } = props
  if (content == null) return <Hero {...rest}>{children}</Hero>
  return (
    <Hero {...rest}>
      {children}
      <Hero.Content placement={placement}>{content}</Hero.Content>
    </Hero>
  )
}

export const Tooltip: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
