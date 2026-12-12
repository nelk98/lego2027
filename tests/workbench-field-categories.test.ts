import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { workbench } from '../docs/.vitepress/workbench.ts'
import type { WorkbenchField } from '../docs/.vitepress/theme/workbench-types.ts'

describe('演练场字段的静态分类', () => {
  const plugin = workbench()
  function categories(platform: 'web' | 'native', slug: string) {
    const id = fileURLToPath(new URL('../docs/' + platform + '/' + slug + '/demo.tsx', import.meta.url))
    const load = plugin.load as (id: string) => string
    const { fields } = JSON.parse(load(id + '?workbench-fields').slice('export default '.length)) as {
      fields: WorkbenchField[]
    }
    return Object.fromEntries(fields.map(field => [field.name, field.category]))
  }

  it('区分 Web 组件配置、标准表单属性和事件，并保留同名的自定义配置与插槽', () => {
    expect(categories('web', 'button')).toMatchObject({
      size: 'props',
      variant: 'props',
      loading: 'props',
      disabled: 'props',
      icon: 'props',
      children: 'props',
      form: 'attrs',
      formAction: 'attrs',
      className: 'attrs',
      style: 'attrs',
      'aria-label': 'attrs',
      onPress: 'events',
      onClickCapture: 'events',
      preventFocusOnPress: 'props'
    })
    expect(categories('web', 'input')).toMatchObject({ autoComplete: 'attrs', form: 'attrs', onValueChange: 'events' })
    expect(categories('web', 'select')).toMatchObject({ value: 'props', name: 'props', onChange: 'events' })
    expect(categories('web', 'slider')).toMatchObject({ value: 'props', render: 'props', onChangeEnd: 'events' })
    expect(categories('web', 'app-layout')).toMatchObject({ renderLink: 'props', toolbar: 'props' })
    expect(categories('web', 'link')).toMatchObject({ href: 'attrs', routerOptions: 'props' })
    expect(categories('web', 'card')).toMatchObject({ title: 'props', children: 'props' })
  }, 30000)

  it('原生平台的通用 View 属性、读屏字段和处理函数与控件选项分别归类', () => {
    expect(categories('native', 'button')).toMatchObject({
      size: 'props',
      variant: 'props',
      isLoading: 'props',
      disabled: 'props',
      accessibilityLabel: 'attrs',
      nativeID: 'attrs',
      testID: 'attrs',
      hitSlop: 'attrs',
      style: 'attrs',
      onPress: 'events',
      onLayout: 'events',
      onAccessibilityAction: 'events'
    })
    expect(categories('native', 'input')).toMatchObject({
      value: 'props',
      ref: 'attrs',
      'aria-label': 'attrs',
      testID: 'attrs',
      onChangeText: 'events'
    })
    expect(categories('native', 'text')).toMatchObject({ type: 'props', color: 'props', className: 'attrs' })
  }, 30000)
})
