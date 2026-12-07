import { Breadcrumbs } from '@lego/ui-web'

export default function Demo() {
  return (
    <Breadcrumbs
      items={[
        { key: 'home', label: '首页', href: '../../' },
        { key: 'web', label: 'Web', href: '../' },
        { key: 'page', label: '当前页' }
      ]}
    />
  )
}
