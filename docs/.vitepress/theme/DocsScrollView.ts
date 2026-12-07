import { createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import { ScrollView } from '@lego/ui-web'

export const DocsScrollView = defineComponent({
  props: { sidebar: Boolean },
  setup(props) {
    const mount = ref<HTMLElement>()
    let root: Root | undefined
    onMounted(() => {
      const target = props.sidebar ? mount.value?.closest<HTMLElement>('.VPSidebar') : document.body
      if (!mount.value || !target) return
      root = createRoot(mount.value)
      root.render(
        createElement(ScrollView, {
          target,
          trigger: props.sidebar ? 'hover' : 'always',
          overflow: { x: 'hidden' },
          scrollbarSlot: props.sidebar ? undefined : mount.value
        })
      )
    })
    onBeforeUnmount(() => root?.unmount())
    return () =>
      h('span', { class: props.sidebar ? undefined : 'docs-page-scrollbars', hidden: props.sidebar, ref: mount })
  }
})
