import { defineComponent, h, nextTick, onMounted, onBeforeUnmount, ref } from 'vue'
import type { ComponentType } from 'react'
import { updateSource, type DemoSource } from '../controls.ts'

const demos = import.meta.glob<{ default: ComponentType; demoSource?: DemoSource }>('../../web/*/*.tsx')

export const ReactDemo = defineComponent({
  props: { example: { type: String, default: 'demo' }, name: { type: String, required: true } },
  setup(props, { slots }) {
    const host = ref<HTMLElement>()
    const failed = ref(false)
    const expanded = ref(false)
    const code = ref('')
    const html = ref('')
    const id = 'source-' + props.name + '-' + props.example
    let dispose: (() => void) | undefined
    onMounted(async () => {
      try {
        const [{ mount }, demo] = await Promise.all([
          import('./mount.ts'),
          demos['../../web/' + props.name + '/' + props.example + '.tsx']()
        ])
        if (!host.value) return
        const source = demo.demoSource
        dispose = mount(host.value, demo.default, source?.name, async changes => {
          html.value = ''
          const text = (code.value = source && Object.keys(changes).length ? updateSource(source, changes) : '')
          if (!text) return
          // 首次调参才加载 TSX 高亮。快速切换或重置后忽略旧结果。
          try {
            const result = await (await import('./highlight.ts')).highlight(text)
            if (code.value === text) html.value = result
          } catch {
            /* 高亮不可用时仍显示并复制最新纯文本。 */
          }
        })
      } catch (error) {
        failed.value = true
        console.error(error)
      }
    })
    onBeforeUnmount(() => dispose?.())
    async function toggle(event: MouseEvent) {
      const button = event.currentTarget as HTMLButtonElement
      expanded.value = !expanded.value
      if (!expanded.value) {
        await nextTick()
        button.scrollIntoView({ block: 'nearest' })
      }
    }
    return () =>
      h('section', { class: 'lego-demo', 'data-example': props.example }, [
        h('div', { ref: host, class: 'vp-raw demo-layout' }),
        failed.value && h('p', { role: 'alert' }, '示例加载失败，请刷新后重试。'),
        h('div', { class: 'lego-demo-source', 'data-expanded': String(expanded.value) }, [
          h(
            'div',
            { class: 'lego-demo-code', id, inert: !expanded.value },
            code.value
              ? [
                  h('div', { class: 'language-tsx', key: 'live' }, [
                    h('button', { type: 'button', class: 'copy', title: '复制代码', 'aria-label': '复制代码' }),
                    h('span', { class: 'lang' }, 'tsx'),
                    html.value ? h('div', { innerHTML: html.value }) : h('pre', [h('code', code.value)])
                  ])
                ]
              : slots.default?.()
          ),
          h('div', { class: 'lego-demo-actions' }, [
            h(
              'button',
              { type: 'button', 'aria-expanded': expanded.value, 'aria-controls': id, onClick: toggle },
              expanded.value ? '收起代码' : '查看代码'
            )
          ])
        ])
      ])
  }
})
