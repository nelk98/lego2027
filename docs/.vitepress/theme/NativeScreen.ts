import { defineComponent, h, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import { useData } from 'vitepress'
import type { ComponentType } from 'react'
import { nativeCatalog } from '../native-catalog.ts'

const demos = import.meta.glob<{ default: ComponentType }>('../../native/*/demo.tsx')
const titles: Record<string, string> = Object.assign({}, ...Object.values(nativeCatalog))

export const NativeScreen = defineComponent({
  setup() {
    const { isDark } = useData()
    const host = ref<HTMLElement>()
    const error = ref('')
    let dispose: (() => void) | undefined
    onMounted(async () => {
      const slug = new URLSearchParams(location.search).get('component') ?? ''
      const load = demos['../../native/' + slug + '/demo.tsx']
      if (!load) {
        error.value = '找不到此组件示例。'
        return
      }
      try {
        const [{ createNativePreview }, demo] = await Promise.all([import('./native-preview.tsx'), load()])
        if (!host.value) return
        document.title = titles[slug] + ' · Lego'
        const preview = createNativePreview(host.value, demo.default, titles[slug])
        const stop = watchEffect(() => preview.render(isDark.value ? 'dark' : 'light'))
        dispose = () => {
          stop()
          preview.unmount()
        }
      } catch (cause) {
        error.value = '示例加载失败，请刷新后重试。'
        console.error(cause)
      }
    })
    onBeforeUnmount(() => dispose?.())
    return () =>
      h('main', { class: 'native-screen', ref: host }, error.value ? h('p', { role: 'alert' }, error.value) : undefined)
  }
})
