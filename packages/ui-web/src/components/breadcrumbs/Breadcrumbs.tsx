import { Breadcrumbs as Hero, type BreadcrumbsProps as NativeProps } from '@heroui/react/breadcrumbs'

/** key 在同一组中须唯一且稳定。 */
export interface BreadcrumbsItem {
  key: string
  label: string
  href?: string
}
export type BreadcrumbsProps = Omit<NativeProps, 'children' | 'items'> & { items: readonly BreadcrumbsItem[] }

function Root(props: BreadcrumbsProps | NativeProps) {
  if (!('items' in props) || !props.items || ('children' in props && props.children != null))
    return <Hero {...(props as NativeProps)} />
  const { items, ...rest } = props as BreadcrumbsProps
  return (
    <Hero {...rest}>
      {items.map(i => (
        <Hero.Item key={i.key} href={i.href}>
          {i.label}
        </Hero.Item>
      ))}
    </Hero>
  )
}

export const Breadcrumbs: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
