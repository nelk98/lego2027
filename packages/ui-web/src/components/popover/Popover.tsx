import type { ReactNode } from 'react'
import { Popover as Hero, type PopoverProps as NativeProps } from '@heroui/react/popover'
import type { PopoverContentProps } from '@heroui/react/popover'
type HeroPlacement = PopoverContentProps['placement']

export type PopoverProps = Omit<NativeProps, 'children' | 'content' | 'title' | 'placement'> & {
  children?: NativeProps['children']
  content?: ReactNode
  title?: string
  placement?: HeroPlacement
}

function Root(props: PopoverProps) {
  const { content, title, placement, children, ...rest } = props
  if (content == null) return <Hero {...rest}>{children}</Hero>
  return (
    <Hero {...rest}>
      {children}
      <Hero.Content placement={placement}>
        <Hero.Dialog aria-label={title ?? '详情'}>
          {title && <Hero.Heading>{title}</Hero.Heading>}
          {content}
        </Hero.Dialog>
      </Hero.Content>
    </Hero>
  )
}

export const Popover: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
