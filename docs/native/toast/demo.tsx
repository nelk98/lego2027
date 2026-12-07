import { useState } from 'react'
import { Button, Text, Toast } from '@lego/ui-native'

export default function Demo() {
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  return (
    <>
      <Button
        onPress={() => {
          setSaved(true)
          setOpen(true)
        }}
      >
        保存更改
      </Button>
      <Text>{saved ? '已保存' : '未保存'}</Text>
      <Toast
        open={open}
        onOpenChange={setOpen}
        title="更改已保存"
        variant="success"
        action={{ label: '撤销', onPress: () => setSaved(false) }}
      />
    </>
  )
}
