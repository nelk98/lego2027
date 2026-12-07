import { useState } from 'react'
import { NumberStepper, ProgressBar } from '@lego/ui-native'

export default function Demo() {
  const [completed, setCompleted] = useState(3)
  return (
    <>
      <ProgressBar label="已下载" value={completed} maxValue={8} />
      <NumberStepper
        accessibilityLabel="已下载文件数"
        value={completed}
        onValueChange={setCompleted}
        minValue={0}
        maxValue={8}
      />
    </>
  )
}
