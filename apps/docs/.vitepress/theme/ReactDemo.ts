import { defineComponent, h, ref, onMounted, onBeforeUnmount, watchEffect } from 'vue'
import { useData } from 'vitepress'
import { accents, accentLabels, type Theme } from '@lego/core/theme'
import type { ComponentType } from 'react'

const demos = import.meta.glob<{ default: ComponentType }>('../../web/*/demo.tsx')
const accent = ref<Theme['accent']>('blue')

export const ReactDemo = defineComponent({
  props: { name: { type: String, required: true } },
  setup(props) {
    const host = ref<HTMLElement>()
    const failed = ref(false)
    const { isDark } = useData()
    let dispose: (() => void) | undefined
    let active = true
    onMounted(async () => {
      // 弹层挂载在 body 上，必须和示例继承同一组颜色。离页时恢复文档原有的属性。
      watchEffect(cleanup => {
        const root = document.documentElement
        const mode = isDark.value ? 'dark' : 'light'
        const theme = root.getAttribute('data-theme')
        const classes = ['lego-theme', 'lego-' + mode, 'lego-' + accent.value]
        root.classList.add(...classes)
        root.dataset.theme = mode
        cleanup(() => {
          root.classList.remove(...classes)
          if (theme === null) delete root.dataset.theme
          else root.dataset.theme = theme
        })
      })
      // 预渲染时不加载 React 和 DOM 组件。快速切页后忽略尚未完成的动态导入。
      try {
        const [{ mount }, demo] = await Promise.all([
          import('./mount.ts'),
          demos['../../web/' + props.name + '/demo.tsx']()
        ])
        if (active && host.value) dispose = mount(host.value, demo.default)
      } catch (error) {
        failed.value = true
        console.error(error)
      }
    })
    onBeforeUnmount(() => {
      active = false
      dispose?.()
    })
    return () =>
      h('section', { class: 'vp-raw lego-demo' }, [
        h('label', { class: 'lego-demo-toolbar' }, [
          '预览主色',
          h(
            'select',
            {
              value: accent.value,
              onChange: (event: Event) => {
                accent.value = (event.target as HTMLSelectElement).value as Theme['accent']
              }
            },
            accents.map(value => h('option', { value }, accentLabels[value]))
          )
        ]),
        h('div', { ref: host, class: 'lego-demo-stage' }),
        failed.value && h('p', { role: 'alert' }, '示例加载失败，请刷新后重试。')
      ])
  }
})
