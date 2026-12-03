import { Accordion as Hero, type AccordionProps as NativeProps } from '@heroui/react/accordion'
import type { ReactNode } from 'react'

/** key 在同一组中须唯一且稳定。 */
export interface AccordionItem {
  key: string
  label: string
  children: ReactNode
  disabled?: boolean
}
export type AccordionProps = Omit<NativeProps, 'children' | 'items'> & { items: readonly AccordionItem[] }

function Root(props: AccordionProps | NativeProps) {
  if (!('items' in props) || !props.items || ('children' in props && props.children != null))
    return <Hero {...(props as NativeProps)} />
  const { items, ...rest } = props as AccordionProps
  return (
    <Hero {...rest}>
      {items.map(i => (
        <Hero.Item key={i.key} id={i.key} isDisabled={i.disabled}>
          <Hero.Heading>
            <Hero.Trigger>
              {i.label}
              <Hero.Indicator />
            </Hero.Trigger>
          </Hero.Heading>
          <Hero.Panel>
            <Hero.Body>{i.children}</Hero.Body>
          </Hero.Panel>
        </Hero.Item>
      ))}
    </Hero>
  )
}

export const Accordion: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
