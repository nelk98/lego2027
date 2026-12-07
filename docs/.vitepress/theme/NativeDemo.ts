import { defineComponent, h, ref } from 'vue'
import { withBase } from 'vitepress'

export const NativeDemo = defineComponent({
  props: { name: { type: String, required: true }, title: { type: String, required: true } },
  setup(props, { slots }) {
    const source = ref(false)
    const url = withBase('/native-preview.html') + '?component=' + encodeURIComponent(props.name)
    return () =>
      h('section', { class: 'native-demo', 'aria-label': props.title + '示例' }, [
        h('div', { class: 'native-demo-toolbar' }, [
          h('div', { class: 'native-demo-views', role: 'group', 'aria-label': '示例视图' }, [
            h(
              'button',
              { type: 'button', 'aria-pressed': !source.value, onClick: () => (source.value = false) },
              '预览'
            ),
            h('button', { type: 'button', 'aria-pressed': source.value, onClick: () => (source.value = true) }, '代码')
          ]),
          h('a', { href: url, target: '_blank', rel: 'noopener', class: 'native-demo-open' }, [
            '独立打开 ',
            h('span', { 'aria-hidden': 'true' }, '↗')
          ])
        ]),
        h('div', { class: 'native-demo-stage', hidden: source.value }, [
          h('div', { class: 'native-device' }, [
            h('iframe', { src: url, title: props.title + ' · 移动端预览', class: 'native-device-screen' })
          ])
        ]),
        h('div', { class: 'native-demo-source', hidden: !source.value }, slots.default?.())
      ])
  }
})
