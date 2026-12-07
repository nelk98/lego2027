import { AppLayout, type AppLayoutItem } from '@lego/ui-web'
import { Link, MemoryRouter, Outlet, Route, Routes, useLocation } from 'react-router'

const items: AppLayoutItem[] = [
  { key: '/items', href: '/items', label: '事项清单', group: '工作区' },
  { key: '/archive', href: '/archive', label: '归档', group: '工作区' }
]

function Shell() {
  const { pathname } = useLocation()
  return (
    <AppLayout
      brand="Lego Studio"
      items={items}
      activeKey={pathname}
      renderLink={(item, props) => (
        // 窄屏抽屉挂载在文档示例外。显式指定本窗口，由 MemoryRouter 接管链接。
        <Link {...props} to={item.href} target="_self" />
      )}
    >
      <div style={{ padding: 16 }}>
        <Outlet />
      </div>
    </AppLayout>
  )
}

export default function Demo() {
  return (
    <div style={{ height: 320, width: '100%' }}>
      <MemoryRouter initialEntries={['/items']}>
        <Routes>
          <Route element={<Shell />}>
            <Route path="items" element={<h3>当前事项</h3>} />
            <Route path="archive" element={<h3>已归档事项</h3>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </div>
  )
}
