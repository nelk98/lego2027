// 仅向整仓构建的子进程传入发布标志，避免开发服务或单端检查生成 dist。
import { execFileSync } from 'node:child_process'

const env = { ...process.env, LEGO_RELEASE: '1' }
for (const args of [
  ['-r', '--filter', './packages/*', 'run', 'build'],
  ['-C', 'apps/web', 'build'],
  ['-C', 'apps/docs', 'build'],
  ['-C', 'apps/mobile', 'build:h5'],
  ['-C', 'apps/mobile', 'build:weapp'],
  ['-C', 'apps/native', 'bundle:release']
])
  execFileSync('pnpm', args, { env, stdio: 'inherit' })
