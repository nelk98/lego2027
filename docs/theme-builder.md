---
layout: false
sidebar: false
title: 主题编辑器
---

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import './.vitepress/theme/builder/builder.scss'

const host = ref<HTMLElement>()
const failed = ref(false)
let dispose: (() => void) | undefined
onMounted(async () => {
  try {
    const { mountBuilder } = await import('./.vitepress/theme/builder/ThemeBuilder.tsx')
    if (host.value) dispose = mountBuilder(host.value)
  } catch {
    failed.value = true
  }
})
onBeforeUnmount(() => dispose?.())
</script>

<div ref="host"></div>
<p v-if="failed" role="alert">主题编辑器加载失败，请刷新后重试。</p>
