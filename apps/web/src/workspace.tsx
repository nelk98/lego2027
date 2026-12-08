import { useLayoutEffect, useState } from 'react'
import { Link, Navigate, Outlet, Route, Routes, matchPath, useLocation, useParams } from 'react-router'
import { AppLayout, Button, type AppLayoutItem } from '@lego/ui-web'

const groups = [
  {
    name: '进行中',
    titles: [
      '统一工作区导航间距',
      '完善深色主题的语义色',
      '键盘浏览与焦点顺序',
      '列表密度与行高规范',
      '面板折叠与展开动效',
      '更新空状态插图'
    ]
  },
  {
    name: '待处理',
    titles: [
      '筛选条件的保存与恢复',
      '表格列宽与对齐方式',
      '搜索框的快捷键提示',
      '侧栏收藏分组',
      '消息中心的未读状态',
      '列表批量选择交互',
      '编辑器工具栏',
      '日期范围选择',
      '跨窗口拖放',
      '长标题的截断策略',
      '标签的键盘操作',
      '列表分组偏好'
    ]
  },
  {
    name: '已完成',
    titles: [
      '统一组件图标尺寸',
      '修订导航命名',
      '对齐输入框标签',
      '同步主题切换状态',
      '整理阴影层级',
      '图标按钮焦点样式'
    ]
  }
]
const items = groups
  .flatMap(group => group.titles.map(title => ({ title, group: group.name })))
  .map((item, index) => ({
    ...item,
    id: 'UI-' + (148 - index),
    tag: ['布局', '主题', '交互', '规范', '动效', '视觉'][index % 6],
    owner: ['YL', 'AC', 'MK', 'JR', 'SN'][index % 5],
    date: '12/' + String(8 + (index % 13)).padStart(2, '0')
  }))
const nav: AppLayoutItem[] = [
  { key: 'items', label: '事项清单', href: '/items', group: '工作区', icon: <span>▤</span> },
  { key: 'groups', label: '状态分组', href: '/groups', group: '工作区', icon: <span>▦</span> }
]

function Workspace() {
  const { pathname } = useLocation()
  const current = nav.find(item => matchPath({ path: item.href, end: false }, pathname))
  const [mode, setMode] = useState(() => document.documentElement.dataset.theme ?? 'system')
  useLayoutEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      document.documentElement.dataset.theme = mode === 'system' ? (media.matches ? 'dark' : 'light') : mode
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [mode])
  const next = mode === 'system' ? 'light' : mode === 'light' ? 'dark' : 'system'
  function switchMode() {
    setMode(next)
    try {
      localStorage.setItem('lego.theme', next)
    } catch {
      // 存储不可用时仍可切换本次会话的主题。
    }
  }
  return (
    <main>
      <AppLayout
        brand={
          <>
            <span className="studio-mark">L</span>Lego Studio
          </>
        }
        items={nav}
        activeKey={current?.key}
        contentKey={pathname}
        header={<>工作区　/　{current?.label ?? '页面'}</>}
        toolbar={<h1 className="studio-title">{current?.label ?? '页面'}</h1>}
        actions={
          <Button variant="ghost" size="small" onPress={switchMode}>
            {next === 'system' ? '跟随系统' : next === 'light' ? '切换浅色' : '切换深色'}
          </Button>
        }
        renderLink={(item, props) => <Link {...props} to={item.href} />}
      >
        <Outlet />
      </AppLayout>
    </main>
  )
}

function ItemList() {
  return groups.map((group, g) => (
    <section className="studio-group" key={group.name}>
      <h2>
        <i data-state={g} />
        {group.name}
        <small>{group.titles.length}</small>
      </h2>
      {items
        .filter(item => item.group === group.name)
        .map(item => (
          <Link key={item.id} to={'/items/' + item.id} className="studio-row">
            <i data-state={g} />
            <code>{item.id}</code>
            <strong>{item.title}</strong>
            <span className="studio-tag">{item.tag}</span>
            <span className="studio-date">{item.date}</span>
            <span className="studio-avatar">{item.owner}</span>
          </Link>
        ))}
    </section>
  ))
}

function ItemDetail() {
  const { id } = useParams()
  const item = items.find(item => item.id === id)
  return (
    <section className="studio-detail">
      <Link to="/items">← 事项清单</Link>
      <h2>{item?.title ?? '找不到该事项'}</h2>
      {item && (
        <p>
          {item.id} · {item.group}
        </p>
      )}
    </section>
  )
}

export function WorkspaceRoutes() {
  return (
    <Routes>
      <Route element={<Workspace />}>
        <Route index element={<Navigate to="/items" replace />} />
        <Route path="items" element={<ItemList />} />
        <Route path="items/:id" element={<ItemDetail />} />
        <Route
          path="groups"
          element={
            <section className="studio-group">
              {groups.map(g => (
                <h2 key={g.name}>
                  {g.name}
                  <small>{g.titles.length}</small>
                </h2>
              ))}
            </section>
          }
        />
        <Route
          path="*"
          element={
            <section className="studio-detail">
              <h2>找不到页面</h2>
              <Link to="/items">返回事项清单</Link>
            </section>
          }
        />
      </Route>
    </Routes>
  )
}
