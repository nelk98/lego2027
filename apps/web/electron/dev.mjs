import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import address from './dev-address.cjs'

const root = fileURLToPath(new URL('../', import.meta.url))
async function running() {
  try {
    const response = await fetch(address.origin + address.healthPath, { signal: AbortSignal.timeout(1500) })
    return response.ok && (await response.text()) === address.healthResponse
  } catch {
    return false
  }
}

let server
try {
  if (!(await running())) {
    server = await createServer({ root })
    await server.listen()
    server.printUrls()
  }
  const binary = process.env.ELECTRON_EXECUTABLE
  const child = spawn(binary || 'pnpm', binary ? ['.'] : ['dlx', 'electron@44.3.0', '.'], {
    cwd: root,
    stdio: 'inherit'
  })
  const interrupt = () => child.kill('SIGINT')
  const terminate = () => child.kill('SIGTERM')
  process.once('SIGINT', interrupt)
  process.once('SIGTERM', terminate)
  try {
    process.exitCode = await new Promise((resolve, reject) => {
      child.once('error', reject)
      child.once('exit', (code, signal) => resolve(code ?? (signal === 'SIGINT' ? 130 : 1)))
    })
  } finally {
    process.removeListener('SIGINT', interrupt)
    process.removeListener('SIGTERM', terminate)
  }
} finally {
  await server?.close()
}
