import { defineConfig } from 'vitest/config'

export default defineConfig({
  cacheDir: '.cache/vitest',
  test: {
    // 仅发现源码契约测试。apps 下的产物检查需要先构建，由各应用自己的命令执行。
    include: ['tests/**/*.test.{ts,tsx,mjs}', 'packages/*/tests/**/*.test.{ts,tsx,mjs}'],
    environment: 'node',
    restoreMocks: true
  }
})
