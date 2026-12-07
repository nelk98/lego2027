import { Drawer } from '@heroui/react/drawer'
import { Fragment, useLayoutEffect, useRef, useState, type MouseEventHandler, type ReactNode } from 'react'
import { ScrollView } from '../scroll-view/ScrollView.tsx'

export interface AppLayoutItem {
  /** 同一布局内唯一。嵌套路由可共用父菜单的 key。 */
  key: string
  label: string
  href: string
  icon?: ReactNode
  /** 相邻且同名的分组共用一个标题。 */
  group?: string
}
export interface AppLayoutLinkProps {
  className: string
  children: ReactNode
  'aria-current'?: 'page'
  onClick: MouseEventHandler<HTMLAnchorElement>
}
export interface AppLayoutProps {
  brand: ReactNode
  items: readonly AppLayoutItem[]
  /** 由宿主根据路由传入；未匹配时所有菜单均保持未选中。 */
  activeKey?: string
  /** 替换标题栏当前位置；默认显示当前菜单名称。 */
  header?: ReactNode
  /** 子路由切换但仍属于同一菜单时，传入 pathname 以重置正文滚动。 */
  contentKey?: string
  /** 固定在正文上方的页面标题或工具栏。 */
  toolbar?: ReactNode
  actions?: ReactNode
  sidebarFooter?: ReactNode
  /** 接入路由库时，将 props 透传给 Link，并用 item.href 设置目的地。 */
  renderLink?: (item: AppLayoutItem, props: AppLayoutLinkProps) => ReactNode
  /** 正文占满剩余空间，父容器需提供确定高度。 */
  children: ReactNode
}

export function AppLayout({
  brand,
  items,
  activeKey,
  header,
  actions,
  toolbar,
  contentKey,
  sidebarFooter,
  renderLink,
  children
}: AppLayoutProps) {
  const [open, setOpen] = useState(false)
  const content = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    setOpen(false)
    if (content.current) content.current.scrollTop = 0
  }, [activeKey, contentKey])

  const navigation = (
    <ScrollView className="lego-layout-menu" aria-label="菜单区域" trigger="hover" overflow={{ x: 'hidden' }}>
      <nav aria-label="主导航">
        {items.map((item, index) => {
          const props: AppLayoutLinkProps = {
            className: 'lego-layout-link',
            'aria-current': item.key === activeKey ? 'page' : undefined,
            children: (
              <>
                {item.icon && <span aria-hidden="true">{item.icon}</span>}
                {item.label}
              </>
            ),
            onClick: event => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) setOpen(false)
            }
          }
          return (
            <Fragment key={item.key}>
              {item.group && item.group !== items[index - 1]?.group && (
                <p className="lego-layout-group">{item.group}</p>
              )}
              {renderLink ? renderLink(item, props) : <a {...props} href={item.href} />}
            </Fragment>
          )
        })}
      </nav>
    </ScrollView>
  )
  const footer = sidebarFooter && <div className="lego-layout-footer">{sidebarFooter}</div>
  return (
    <div className="lego-app-layout">
      <aside className="lego-layout-sidebar">
        <div className="lego-layout-brand">{brand}</div>
        {navigation}
        {footer}
      </aside>
      <div className="lego-layout-workspace">
        <header className="lego-layout-header">
          <Drawer isOpen={open} onOpenChange={setOpen}>
            <Drawer.Trigger className="lego-layout-trigger" aria-label="打开导航">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor">
                <rect x="2" y="3" width="14" height="12" rx="2" />
                <path d="M7 3v12" />
              </svg>
            </Drawer.Trigger>
            <Drawer.Backdrop>
              <Drawer.Content placement="left">
                <Drawer.Dialog className="lego-layout-drawer" aria-label="工作区导航">
                  <Drawer.Header>
                    <Drawer.Heading>{brand}</Drawer.Heading>
                    <Drawer.CloseTrigger aria-label="关闭导航" />
                  </Drawer.Header>
                  {navigation}
                  {footer}
                </Drawer.Dialog>
              </Drawer.Content>
            </Drawer.Backdrop>
          </Drawer>
          <div className="lego-layout-location">{header ?? items.find(item => item.key === activeKey)?.label}</div>
          {actions}
        </header>
        <div className="lego-layout-panel">
          {toolbar && <div className="lego-layout-toolbar">{toolbar}</div>}
          <ScrollView className="lego-layout-content" ref={content} aria-label="正文" trigger="hover">
            {children}
          </ScrollView>
        </div>
      </div>
    </div>
  )
}
