import { Breadcrumbs } from '@lego/ui-web'

export default function Demo() {
  return (
    <Breadcrumbs
      items={[
        { key: 'list', label: '组件', href: '../' },
        { key: 'current', label: '面包屑' }
      ]}
    />
  )
}
