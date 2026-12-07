import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import {
  Accordion,
  BottomSheet,
  Dialog,
  ListGroup,
  Menu,
  MobileChoice,
  MobilePanel,
  Popover,
  Select,
  SubMenu,
  Tabs,
  TagGroup,
  Toast,
  useNativeColors
} from '@lego/ui-native'

const views = [
  { key: 'summary', label: '概览', children: '查看当前项目的摘要。' },
  { key: 'history', label: '历史', children: '查看最近的更改。' }
]
const actions = [
  { key: 'copy', label: '复制名称' },
  { key: 'save', label: '保存副本' }
]
const detailActions = [{ key: 'rename', label: '重命名' }]

export function OverlaysDemo() {
  const [panel, setPanel] = useState<'dialog' | 'sheet'>()
  const [notice, setNotice] = useState(false)
  const [message, setMessage] = useState('')
  const [tags, setTags] = useState([
    { key: 'draft', label: '草稿' },
    { key: 'review', label: '待审阅' }
  ])
  const c = useNativeColors()
  function notify(key: string) {
    setMessage([...actions, ...detailActions, ...views].find(i => i.key === key)?.label ?? key)
    setNotice(true)
  }
  return (
    <MobilePanel title="导航与弹层">
      <View style={styles.stack}>
        <Accordion
          items={[
            { key: 'intro', label: '项目说明', children: '展开各项可查看更多信息。' },
            { key: 'update', label: '更新记录', children: '暂无新记录。' }
          ]}
        />
        <Tabs items={views} />
        <ListGroup
          items={views.map(({ key, label, children }) => ({ key, label, description: children }))}
          onAction={notify}
        />
        <TagGroup items={tags} selectionMode="multiple" onRemove={key => setTags(tags.filter(i => i.key !== key))} />
        {tags.length < 2 && (
          <MobileChoice
            label="恢复标签"
            onChoose={() =>
              setTags([
                { key: 'draft', label: '草稿' },
                { key: 'review', label: '待审阅' }
              ])
            }
          />
        )}
        <Select label="视图" options={views.map(i => ({ value: i.key, label: i.label }))} />
        <Popover label="使用帮助">
          <Text style={{ color: c.text }}>轻点弹层外部关闭帮助。</Text>
        </Popover>
        <Menu label="项目操作" items={actions} onAction={notify}>
          <SubMenu label="更多操作" items={detailActions} />
        </Menu>
        <MobileChoice label="打开对话框" onChoose={() => setPanel('dialog')} />
        <Dialog
          open={panel === 'dialog'}
          onOpenChange={() => setPanel(undefined)}
          title="保存更改"
          description="保存后可以从历史中查看。"
        >
          <MobileChoice
            label="保存"
            onChoose={() => {
              setPanel(undefined)
              notify('已保存')
            }}
          />
        </Dialog>
        <MobileChoice label="打开底部面板" onChoose={() => setPanel('sheet')} />
        <BottomSheet open={panel === 'sheet'} title="选择操作" onOpenChange={() => setPanel(undefined)}>
          <ListGroup
            items={actions}
            onAction={key => {
              setPanel(undefined)
              notify(key)
            }}
          />
        </BottomSheet>
        <MobileChoice label="显示通知" onChoose={() => notify('项目已更新')} />
        <Toast open={notice} title={message} onOpenChange={setNotice} />
      </View>
    </MobilePanel>
  )
}
const styles = StyleSheet.create({ stack: { gap: 12 } })
