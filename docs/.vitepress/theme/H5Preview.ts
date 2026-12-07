import { defineComponent, h, ref } from 'vue'

declare const __H5_URL__: string

export const H5Preview = defineComponent({
  setup() {
    const open = ref(false)
    return () => {
      // 部署到内网后不访问读者的本机端口。
      const url = __H5_URL__ || (['localhost', '127.0.0.1'].includes(location.hostname) ? 'http://127.0.0.1:4319/' : '')
      if (!url) return h('p', '此站点未配置 H5 预览地址，请按下文在本机启动。')
      return open.value
        ? h('iframe', { class: 'lego-phone', title: 'Taro H5 预览', src: url })
        : h('button', { class: 'lego-h5-launch', onClick: () => (open.value = true) }, '加载 H5 预览')
    }
  }
})
