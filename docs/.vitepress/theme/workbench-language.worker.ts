import { createWorkbenchLanguage } from './workbench-language.ts'
import type { LanguageRequest, LanguageResponse, WorkbenchTypeEnvironment } from './workbench-language-protocol.ts'

let loading: Promise<ReturnType<typeof createWorkbenchLanguage>> | undefined

async function respond(request: LanguageRequest): Promise<LanguageResponse> {
  const { kind, id } = request
  if (kind === 'init') {
    loading = (async () => {
      const response = await fetch(request.url)
      if (!response.ok) throw new Error('类型声明加载失败（' + response.status + '）')
      const environment: WorkbenchTypeEnvironment = await response.json()
      return createWorkbenchLanguage(environment)
    })()
    await loading
    return { id, kind, result: null }
  }
  const service = await loading
  if (!service) throw new Error('编辑器尚未加载类型声明。')
  switch (kind) {
    case 'complete':
      return { id, kind, result: service.complete(request) }
    case 'details':
      return { id, kind, result: service.details(request) }
    case 'hover':
      return { id, kind, result: service.hover(request) }
    case 'diagnostics':
      return { id, kind, result: service.diagnostics(request) }
  }
}

self.onmessage = async (event: MessageEvent<LanguageRequest>) => {
  let reply: LanguageResponse
  try {
    reply = await respond(event.data)
  } catch (error) {
    reply = { id: event.data.id, kind: 'error', error: String(error) }
  }
  self.postMessage(reply)
}
