import { Fragment, type ReactNode } from 'react'
import { ListGroup as Hero } from 'heroui-native/list-group'
import { Separator } from 'heroui-native/separator'

export interface ListGroupItem {
  key: string
  prefix?: ReactNode
  label: string
  description?: string
  disabled?: boolean
}
export interface ListGroupProps {
  items: readonly ListGroupItem[]
  onAction?: (key: string) => void
}

export function ListGroup({ items, onAction }: ListGroupProps) {
  return (
    <Hero accessibilityRole="list">
      {items.map((item, i) => (
        <Fragment key={item.key}>
          {i > 0 && <Separator style={{ marginHorizontal: 16 }} />}
          <Hero.Item
            disabled={item.disabled || !onAction}
            accessibilityRole={onAction ? 'button' : 'text'}
            accessibilityState={{ disabled: !!item.disabled }}
            accessibilityLabel={[item.label, item.description].filter(Boolean).join('，')}
            onPress={onAction && !item.disabled ? () => onAction(item.key) : undefined}
          >
            {item.prefix && <Hero.ItemPrefix>{item.prefix}</Hero.ItemPrefix>}
            <Hero.ItemContent>
              <Hero.ItemTitle>{item.label}</Hero.ItemTitle>
              {item.description && <Hero.ItemDescription>{item.description}</Hero.ItemDescription>}
            </Hero.ItemContent>
            {onAction && <Hero.ItemSuffix />}
          </Hero.Item>
        </Fragment>
      ))}
    </Hero>
  )
}
