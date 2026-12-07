import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import {
  Checkbox,
  ControlField,
  Description,
  FieldError,
  Input,
  InputGroup,
  InputOTP,
  Label,
  MobilePanel,
  Radio,
  RadioGroup,
  SearchField,
  Slider,
  Switch,
  TextArea,
  TextField
} from '@lego/ui-native'

export function FieldsDemo() {
  const [name, setName] = useState('')
  const [touched, setTouched] = useState(false)
  const [search, setSearch] = useState('')
  const [code, setCode] = useState('')
  const [volume, setVolume] = useState(50)
  return (
    <View style={styles.list}>
      <MobilePanel title="文本与输入">
        <View style={styles.fields}>
          <TextField
            label="名称"
            required
            description="最多 30 个字符"
            error={touched && !name.trim() ? '请输入名称' : undefined}
            value={name}
            onChangeText={setName}
            maxLength={30}
            onBlur={() => setTouched(true)}
          />
          <Label>短标题</Label>
          <Input accessibilityLabel="短标题" placeholder="输入标题" />
          <Label>时长</Label>
          <InputGroup
            prefix="约"
            suffix="分钟"
            inputMode="numeric"
            accessibilityLabel="时长，单位分钟"
            placeholder="15"
          />
          <Label>备注</Label>
          <TextArea accessibilityLabel="备注" placeholder="输入多行内容" />
          <SearchField value={search} onChangeText={setSearch} />
          <Description>{search ? '搜索内容：' + search : '输入关键词可清除搜索'}</Description>
          <Label>四位验证码</Label>
          <InputOTP maxLength={4} pattern={/^\d*$/} value={code} onChangeText={setCode} />
          <FieldError invalid={code.length > 0 && code.length < 4}>还需输入 {4 - code.length} 位数字</FieldError>
        </View>
      </MobilePanel>
      <MobilePanel title="选择与调整">
        <View style={styles.fields}>
          <ControlField label="显示说明" description="点击整行切换" defaultSelected />
          <Checkbox label="包含已完成项目" />
          <Switch label="自动更新" />
          <Radio label="选择默认视图" />
          <Label>排序方式</Label>
          <RadioGroup
            accessibilityLabel="排序方式"
            defaultValue="time"
            options={[
              { value: 'time', label: '按时间' },
              { value: 'title', label: '按名称' }
            ]}
          />
          <Label>音量 · {volume}</Label>
          <Slider accessibilityLabel="音量" value={volume} step={5} onChange={setVolume} />
        </View>
      </MobilePanel>
    </View>
  )
}
const styles = StyleSheet.create({ list: { gap: 16 }, fields: { gap: 10 } })
