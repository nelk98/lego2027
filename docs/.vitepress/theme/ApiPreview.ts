import { defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import type { ComponentType } from 'react'

const previews = import.meta.glob<{ default: ComponentType<{ field: string }> }>('../../web/*/api/*.tsx')

export const ApiPreview = defineComponent({
  props: {
    field: { type: String, required: true },
    name: { type: String, required: true },
    file: { type: String, required: true }
  },
  setup(props) {
    const host = ref<HTMLElement>()
    const failed = ref(false)
    let dispose: (() => void) | undefined
    onMounted(async () => {
      try {
        const [{ createRoot }, { createElement }, { default: Preview }] = await Promise.all([
          import('react-dom/client'),
          import('react'),
          previews['../../web/' + props.name + '/' + props.file]()
        ])
        if (!host.value) return
        const root = createRoot(host.value)
        dispose = () => root.unmount()
        root.render(createElement(Preview, { field: props.field }))
      } catch (error) {
        failed.value = true
        console.error(error)
      }
    })
    onBeforeUnmount(() => dispose?.())
    return () =>
      h('div', { class: 'api-preview' }, [
        h('div', { ref: host, class: 'vp-raw' }),
        failed.value && h('p', { role: 'alert' }, '示例加载失败，请刷新后重试。')
      ])
  }
})
