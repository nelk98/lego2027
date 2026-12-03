import { useState } from 'react'
import { Button, Checkbox, ConfigProvider, RadioGroup, Select, Switch } from '@lego/ui-web'

const spacing = [
  { label: '标准', value: 'normal' },
  { label: '紧凑', value: 'compact' },
  { label: '暂不可选', value: 'unused', disabled: true }
]
const layouts = [
  { label: '卡片', value: 'cards' },
  { label: '列表', value: 'list' }
]

export function ControlLab() {
  const [dense, setDense] = useState('normal')
  const [layout, setLayout] = useState('cards')
  const [details, setDetails] = useState(false)
  const [locked, setLocked] = useState(false)
  function reset() {
    setDense('normal')
    setLayout('cards')
    setDetails(false)
  }
  return (
    <section className="panel control-lab" aria-label="表单控件">
      <div className="panel-no">04 / FORM CONTROLS</div>
      <h2>表单控件</h2>
      <Switch label="禁用控件" checked={locked} onChange={setLocked} />
      <ConfigProvider disabled={locked}>
        <div className="control-row">
          <span>排列方式</span>
          <Select label="排列方式" options={spacing} value={dense} onChange={setDense} />
        </div>
        <div className="control-row">
          <span>视图</span>
          <RadioGroup label="视图" options={layouts} value={layout} onChange={setLayout} />
        </div>
        <div className="control-row">
          <Checkbox label="显示说明" checked={details} onChange={setDetails} />
          <Button variant="secondary" size="small" onPress={reset}>
            重置控件
          </Button>
        </div>
        {details && <p>此区域的控件继承同一份禁用设置。</p>}
      </ConfigProvider>
    </section>
  )
}
