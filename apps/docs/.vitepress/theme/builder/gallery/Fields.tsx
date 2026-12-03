/*! 改编自 HeroUI v3 1779d14 的中文官网示例。Copyright 2025 NextUI Inc.，Apache-2.0。 */
import {
  Checkbox,
  Description,
  FieldError,
  Header,
  Input,
  Kbd,
  Label,
  ListBox,
  Radio,
  RadioGroup,
  Select,
  Separator,
  Slider,
  Spinner,
  Surface,
  Switch,
  Tabs,
  TextField
} from '@heroui/react'
import { Icon } from '../Icon.tsx'
const copy = {
  listBox: {
    ariaLabel: '文件操作',
    actions: '操作',
    newFile: '新建文件',
    newFileDescription: '创建一个新文件',
    editFile: '编辑文件',
    editFileDescription: '修改内容',
    dangerZone: '危险操作',
    deleteFile: '删除文件',
    deleteFileDescription: '移到回收站'
  },
  select: {
    placeholder: '请选择',
    label: '州',
    options: {
      florida: '佛罗里达',
      delaware: '特拉华',
      california: '加利福尼亚',
      texas: '得克萨斯',
      newYork: '纽约',
      washington: '华盛顿'
    }
  },
  slider: {
    label: '价格'
  },
  tabs1: {
    ariaLabel: '选项',
    all: '全部'
  },
  tabs2: {
    ariaLabel: '选项',
    chats: '聊天',
    emails: '邮件'
  },
  textfield: {
    label: '您的邮箱',
    placeholder: 'john@email.com',
    description: '我们不会分享您的邮箱',
    error: '邮箱无效'
  },
  uiComponents: {
    checkboxAriaLabel: '复选框指示器示例',
    switchAriaLabel: '开关启用状态示例',
    radioAriaLabel: '单选按钮示例'
  }
}
export function TextfieldDemo() {
  const t = copy.textfield

  return (
    <div>
      <TextField isRequired className="items-start" name="name">
        <Label>{t.label}</Label>
        <Input className="w-[256px]" placeholder={t.placeholder} />
        <Description className="mt-0.5">{t.description}</Description>
        <FieldError>{t.error}</FieldError>
      </TextField>
    </div>
  )
}

export function SelectDemo() {
  const t = copy.select
  const options = t.options

  return (
    <Select isRequired className="w-[256px]" placeholder={t.placeholder}>
      <Label>{t.label}</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item id="florida" textValue={options.florida}>
            {options.florida}
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="delaware" textValue={options.delaware}>
            {options.delaware}
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="california" textValue={options.california}>
            {options.california}
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="texas" textValue={options.texas}>
            {options.texas}
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="new-york" textValue={options.newYork}>
            {options.newYork}
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="washington" textValue={options.washington}>
            {options.washington}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
  )
}

export function UIComponentsDemo() {
  const t = copy.uiComponents

  return (
    <div className="flex w-full items-center justify-center gap-8">
      {/* Checkbox - Selected State */}
      <Checkbox defaultSelected aria-label={t.checkboxAriaLabel}>
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
        </Checkbox.Content>
      </Checkbox>

      {/* Switch - On State */}
      <Switch defaultSelected aria-label={t.switchAriaLabel}>
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
        </Switch.Content>
      </Switch>

      {/* Radio Buttons - Unselected and Selected */}
      <RadioGroup
        aria-label={t.radioAriaLabel}
        className="gap-8"
        defaultValue="option2"
        name="demo"
        orientation="horizontal"
      >
        <Radio value="option1">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
          </Radio.Content>
        </Radio>
        <Radio value="option2">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
          </Radio.Content>
        </Radio>
      </RadioGroup>

      {/* Spinner */}
      <Spinner />
    </div>
  )
}

export function SliderDemo() {
  return (
    <div className="w-[256px] px-1">
      <Slider
        className="w-full max-w-xs"
        defaultValue={250}
        formatOptions={{ currency: 'USD', style: 'currency' }}
        maxValue={500}
        minValue={0}
        step={10}
      >
        <Label>{copy.slider.label}</Label>
        <Slider.Output />
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>
    </div>
  )
}

export function TabsDemo1() {
  const t = copy.tabs1

  return (
    <Tabs className="w-[256px]">
      <Tabs.ListContainer>
        <Tabs.List aria-label={t.ariaLabel}>
          <Tabs.Tab id="1d">
            1D
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab id="7d">
            7D
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab id="1m">
            1M
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab id="1y">
            1Y
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab id="all">
            {t.all}
            <Tabs.Indicator />
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>
    </Tabs>
  )
}

export function TabsDemo2() {
  const t = copy.tabs2

  return (
    <Tabs className="w-[256px]">
      <Tabs.ListContainer>
        <Tabs.List aria-label={t.ariaLabel}>
          <Tabs.Tab className="gap-1.5" id="chats">
            <Icon name="comment" />
            <span>{t.chats}</span>
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab className="gap-1.5" id="emails">
            <Icon name="envelope" />
            <span>{t.emails}</span>
            <Tabs.Indicator />
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>
    </Tabs>
  )
}

export function ListBoxDemo() {
  const t = copy.listBox

  return (
    <Surface className="w-[256px] rounded-3xl shadow-surface">
      <ListBox aria-label={t.ariaLabel} className="w-full p-2" selectionMode="none">
        <ListBox.Section>
          <Header>{t.actions}</Header>
          <ListBox.Item id="new-file" textValue={t.newFile}>
            <div className="flex h-8 items-start justify-center pt-px">
              <Icon className="size-4 shrink-0 text-muted" name="square-plus" />
            </div>
            <div className="flex flex-col">
              <Label>{t.newFile}</Label>
              <Description>{t.newFileDescription}</Description>
            </div>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>N</Kbd.Content>
            </Kbd>
          </ListBox.Item>
          <ListBox.Item id="edit-file" textValue={t.editFile}>
            <div className="flex h-8 items-start justify-center pt-px">
              <Icon className="size-4 shrink-0 text-muted" name="pencil" />
            </div>
            <div className="flex flex-col">
              <Label>{t.editFile}</Label>
              <Description>{t.editFileDescription}</Description>
            </div>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>E</Kbd.Content>
            </Kbd>
          </ListBox.Item>
        </ListBox.Section>
        <Separator />
        <ListBox.Section>
          <Header>{t.dangerZone}</Header>
          <ListBox.Item id="delete-file" textValue={t.deleteFile} variant="danger">
            <div className="flex h-8 items-start justify-center pt-px">
              <Icon className="size-4 shrink-0 text-danger" name="trash-bin" />
            </div>
            <div className="flex flex-col">
              <Label>{t.deleteFile}</Label>
              <Description>{t.deleteFileDescription}</Description>
            </div>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Abbr keyValue="shift" />
              <Kbd.Content>D</Kbd.Content>
            </Kbd>
          </ListBox.Item>
        </ListBox.Section>
      </ListBox>
    </Surface>
  )
}
