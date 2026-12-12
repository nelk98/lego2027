import { defineComponent, h, onBeforeUnmount, onMounted, ref, type PropType } from 'vue'
import type { ComponentType, Context } from 'react'
import type { Settings, WorkbenchField } from './workbench-types.ts'
import type { Inspection } from './use-workbench-draft.ts'

type Schema = { component: string; fields: WorkbenchField[]; inspection: Inspection }
type Demo = { default: ComponentType; Settings: Context<Settings> }
const schemas = import.meta.glob<Schema>(['../../web/*/demo.tsx', '../../native/*/demo.tsx'], {
  query: '?workbench-fields',
  import: 'default'
})
const sources = import.meta.glob<string>(['../../web/*/demo.tsx', '../../native/*/demo.tsx'], {
  query: '?raw',
  import: 'default'
})
const demos = import.meta.glob<Demo>('../../web/*/demo.tsx', { query: '?workbench-demo' })
export type Documented = Record<string, { note: string; initial: string }>

export const ComponentWorkbench = defineComponent({
  props: {
    platform: { type: String, required: true },
    slug: { type: String, required: true },
    documented: { type: Object as PropType<Documented>, default: () => ({}) }
  },
  setup(props) {
    const host = ref<HTMLElement>()
    const failure = ref(false)
    let observer: IntersectionObserver | undefined
    let dispose: (() => void) | undefined
    async function load() {
      const path = '../../' + props.platform + '/' + props.slug + '/demo.tsx'
      try {
        const [{ createRoot }, { createElement }, { Workbench }, schema, source, demo] = await Promise.all([
          import('react-dom/client'),
          import('react'),
          import('./Workbench.tsx'),
          schemas[path](),
          sources[path](),
          props.platform === 'web' ? demos[path]() : undefined
        ])
        if (!host.value) return
        const root = createRoot(host.value)
        dispose = () => root.unmount()
        root.render(
          createElement(Workbench, { ...schema, source, demo, slug: props.slug, documented: props.documented })
        )
      } catch (error) {
        console.error(error)
        failure.value = true
      }
    }
    onMounted(() => {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer?.disconnect()
          void load()
        }
      })
      observer.observe(host.value!)
    })
    onBeforeUnmount(() => {
      observer?.disconnect()
      dispose?.()
    })
    return () =>
      h(
        'section',
        { class: 'component-workbench vp-raw', 'aria-label': '组件演练场', 'data-platform': props.platform },
        [h('div', { ref: host }), failure.value && h('p', { role: 'alert' }, '演练场加载失败，请刷新后重试。')]
      )
  }
})
