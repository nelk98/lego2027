import type { ButtonProps } from '@lego/ui-web'

// 试用区和代码区共用一组静态 props，避免显示的取值与实际按钮不一致。
export interface ButtonSample {
  value: string
  note: string
  props: Pick<
    ButtonProps,
    'variant' | 'size' | 'type' | 'iconPosition' | 'loading' | 'disabled' | 'block' | 'aria-label'
  > & {
    icon?: string
    children?: string
  }
  example?: string
}

export const samples = {
  variant: [
    { value: 'primary', note: '突出当前操作区的主要操作。', props: { variant: 'primary', children: '保存' } },
    { value: 'secondary', note: '与主操作并列的次要操作。', props: { variant: 'secondary', children: '取消' } },
    { value: 'tertiary', note: '较低层级的常规操作。', props: { variant: 'tertiary', children: '编辑' } },
    { value: 'outline', note: '用边框区分相邻操作。', props: { variant: 'outline', children: '导出' } },
    { value: 'ghost', note: '用于工具栏等需要弱化背景的场景。', props: { variant: 'ghost', children: '更多' } },
    { value: 'danger', note: '强调删除等破坏性操作。', props: { variant: 'danger', children: '删除' } },
    { value: 'danger-soft', note: '用柔和的危险色提示移除操作。', props: { variant: 'danger-soft', children: '移除' } }
  ],
  size: [
    { value: 'small', note: '适合紧凑的工具栏。', props: { size: 'small', children: '小尺寸' } },
    { value: 'medium', note: '常规操作区的默认尺寸。', props: { size: 'medium', children: '中尺寸' } },
    { value: 'large', note: '为主要操作提供更大的点击区域。', props: { size: 'large', children: '大尺寸' } }
  ],
  disabled: [
    { value: 'false', note: '允许交互，可覆盖上层禁用配置。', props: { disabled: false, children: '可用' } },
    { value: 'true', note: '保留按钮位置，禁止触发操作。', props: { disabled: true, children: '已禁用' } }
  ],
  loading: [
    { value: 'false', note: '显示原有图标，可以按下按钮。', props: { loading: false, icon: '↑', children: '上传' } },
    {
      value: 'true',
      note: '加载指示替换图标，同时阻止重复触发。',
      props: { loading: true, icon: '↑', children: '上传中' }
    }
  ],
  icon: [{ value: 'ReactNode', note: '图标与按钮文字一起显示。', props: { icon: '＋', children: '新建' } }],
  iconPosition: [
    { value: 'start', note: '图标位于文字之前。', props: { icon: '←', iconPosition: 'start', children: '上一步' } },
    { value: 'end', note: '图标位于文字之后。', props: { icon: '→', iconPosition: 'end', children: '下一步' } }
  ],
  block: [
    { value: 'false', note: '宽度跟随按钮内容。', props: { block: false, children: '按内容宽度' } },
    { value: 'true', note: '占满父容器可用宽度。', props: { block: true, children: '占满一行' } }
  ],
  type: [
    { value: 'button', note: '仅触发按钮本身的操作。', props: { type: 'button', children: '普通操作' } },
    { value: 'submit', note: '触发所属表单的提交事件。', props: { type: 'submit', children: '提交' } },
    { value: 'reset', note: '触发所属表单的重置事件。', props: { type: 'reset', children: '重置' } }
  ],
  onClick: [
    {
      value: 'onClick',
      note: '点击后执行回调。试用区会记录触发次数。',
      props: { children: '点击' },
      example: '<Button onClick={() => setCount(n => n + 1)}>点击</Button>'
    }
  ],
  onPress: [
    {
      value: 'onPress',
      note: '鼠标、触摸或键盘按压均可触发回调。',
      props: { children: '按下' },
      example: '<Button onPress={() => setCount(n => n + 1)}>按下</Button>'
    }
  ],
  'aria-label': [
    {
      value: 'string',
      note: '为纯图标按钮提供读屏名称，这里的名称是「新增条目」。',
      props: { icon: '＋', 'aria-label': '新增条目' }
    }
  ],
  children: [{ value: 'ReactNode', note: '子节点作为按钮内容显示。', props: { children: '保存更改' } }]
} satisfies Partial<Record<keyof ButtonProps, ButtonSample[]>>

export type ButtonField = keyof typeof samples

export function sampleCode(sample: ButtonSample) {
  if (sample.example) return sample.example
  const { children, ...props } = sample.props
  const attributes = Object.entries(props)
    .map(([name, value]) => {
      if (value === true) return ' ' + name
      if (value === false) return ' ' + name + '={false}'
      return ' ' + name + '=' + JSON.stringify(value)
    })
    .join('')
  return children ? `<Button${attributes}>${children}</Button>` : `<Button${attributes} />`
}
