import { useState } from 'react'
import { Badge, MobilePanel, NumberStepper, ProgressBar, Text } from '@lego/ui-native'

export function ProDemo() {
  const [completed, setCompleted] = useState(3)
  return (
    <>
      <MobilePanel title="Badge">
        <Badge anchor={<Text>待处理项目　</Text>}>{8 - completed}</Badge>
      </MobilePanel>
      <MobilePanel title="NumberStepper">
        <NumberStepper
          accessibilityLabel="已完成项目"
          value={completed}
          onValueChange={setCompleted}
          minValue={0}
          maxValue={8}
        />
      </MobilePanel>
      <MobilePanel title="ProgressBar">
        <ProgressBar label="完成进度" value={completed} maxValue={8} />
        <ProgressBar label="正在同步" indeterminate />
      </MobilePanel>
    </>
  )
}
