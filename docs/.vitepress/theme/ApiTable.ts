import { defineComponent, h, ref } from 'vue'

export const ApiTable = defineComponent({
  name: 'ApiTable',
  setup(_, { slots }) {
    const selected = ref<number>()
    function toggle(index: number) {
      selected.value = selected.value === index ? undefined : index
    }
    return () => h('table', { class: 'lego-api-table' }, slots.default?.({ selected: selected.value, toggle }))
  }
})
