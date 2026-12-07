export type Value = string | number | boolean
export type Changes = Record<string, Value>
export type Controls = Record<string, boolean | { initial: string | number; options: readonly (string | number)[] }>
const choices = (initial: string | number, ...options: (string | number)[]) => ({ initial, options })
const size = choices('medium', 'small', 'medium', 'large')
const nativeSize = choices('md', 'sm', 'md', 'lg')
const color = (initial: string) => choices(initial, 'default', 'accent', 'success', 'warning', 'danger')
const layer = (initial: string) => choices(initial, 'default', 'secondary', 'tertiary', 'transparent')
const field = { disabled: false, isReadOnly: false }
const progress = { value: choices(65, 0, 25, 50, 65, 75, 100) }
const variant = choices('primary', 'primary', 'secondary', 'tertiary', 'outline', 'ghost', 'danger', 'danger-soft')

// 只暴露适合独立调整的属性。示例自身管理的受控值和事件保持不变。
export const controls: Record<string, Controls> = {
  Button: { variant, size, disabled: false, loading: false, block: false },
  Checkbox: { disabled: false },
  Switch: { size, disabled: false },
  RadioGroup: { disabled: false },
  Select: { disabled: false },
  TextField: { ...field, multiline: false },
  NumberField: { ...field, step: choices(1, 1, 2, 5) },
  SearchField: field,
  Input: { disabled: false, readOnly: false },
  TextArea: { disabled: false, readOnly: false, rows: choices(2, 2, 4, 6) },
  Slider: { showValue: true, disabled: false },
  ToggleButton: { isDisabled: false },
  Surface: { variant: layer('secondary') },
  Card: { variant: layer('default') },
  Avatar: { size: nativeSize },
  Chip: { size: nativeSize, color: color('success'), variant: choices('soft', 'primary', 'secondary', 'soft') },
  Badge: { color: color('danger'), size: nativeSize },
  Table: { loading: false },
  Tabs: { orientation: choices('horizontal', 'horizontal', 'vertical') },
  Accordion: { allowsMultipleExpanded: false },
  Disclosure: { isDisabled: false },
  Pagination: { pageSize: choices(10, 5, 10, 15), disabled: false },
  Dialog: { triggerVariant: variant },
  Tooltip: { delay: choices(200, 0, 200, 500, 1000) },
  Alert: { status: color('success') },
  Spinner: { size: { ...nativeSize, initial: 'sm' } },
  ProgressBar: { ...progress, showValue: true, isIndeterminate: false },
  ProgressCircle: { ...progress, isIndeterminate: false },
  Meter: { ...progress, showValue: true },
  ConfigProvider: { size: { ...size, initial: 'small' } }
}
export interface DemoSource {
  name: string
  text: string
  insert: number
  attributes: Record<string, [number, number]>
}
/** 在同一份 TSX 的原始位置更新属性，保留其余代码和回调。 */
export function updateSource(source: DemoSource, changes: Changes) {
  const edits: { start: number; end: number; text: string }[] = []
  const added: string[] = []
  for (const [key, value] of Object.entries(changes)) {
    const text = key + '=' + (typeof value === 'string' ? JSON.stringify(value) : '{' + value + '}')
    const range = source.attributes[key]
    if (range) edits.push({ start: range[0], end: range[1], text })
    else added.push(text)
  }
  if (added.length) edits.push({ start: source.insert, end: source.insert, text: ' ' + added.join(' ') })
  return edits
    .sort((a, b) => b.start - a.start)
    .reduce((text, edit) => text.slice(0, edit.start) + edit.text + text.slice(edit.end), source.text)
}
