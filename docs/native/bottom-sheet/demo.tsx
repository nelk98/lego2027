import { useState } from 'react'
import { BottomSheet, Button, ListGroup } from '@lego/ui-native'

export default function Demo() {
  const [open, setOpen] = useState(false)
  const [sort, setSort] = useState('updated')
  const items = [
    { key: 'updated', label: '最近更新' },
    { key: 'name', label: '按名称' }
  ]
  return (
    <>
      <Button onPress={() => setOpen(true)}>排序 · {items.find(item => item.key === sort)?.label}</Button>
      <BottomSheet open={open} onOpenChange={setOpen} title="排序方式" description="选择列表的排列顺序。">
        <ListGroup
          items={items}
          onAction={key => {
            setSort(key)
            setOpen(false)
          }}
        />
      </BottomSheet>
    </>
  )
}
