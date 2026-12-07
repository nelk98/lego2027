import { Popover, Text } from '@lego/ui-native'

export default function Demo() {
  return (
    <Popover label="文件格式说明">
      <Text weight="semibold">支持的格式</Text>
      <Text>图片可使用 PNG 或 JPEG 格式。</Text>
    </Popover>
  )
}
