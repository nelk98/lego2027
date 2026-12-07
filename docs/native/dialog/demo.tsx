import { useState } from 'react'
import { Button, Dialog, Text } from '@lego/ui-native'

export default function Demo() {
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  return (
    <>
      <Button onPress={() => setOpen(true)}>保存草稿</Button>
      <Text>{saved ? '草稿已保存' : '有未保存的更改'}</Text>
      <Dialog open={open} onOpenChange={setOpen} title="保存草稿？" description="之后可以继续编辑。">
        <Button
          onPress={() => {
            setSaved(true)
            setOpen(false)
          }}
        >
          确认保存
        </Button>
      </Dialog>
    </>
  )
}
