if (process.env.LEGO_RELEASE !== '1') {
  console.error(
    '库的 dist 仅在 Lego 整体构建时生成。开发用根目录的 pnpm dev:web 或 pnpm dev:h5，整体构建用 pnpm build。'
  )
  process.exit(1)
}
