export interface WorkbenchTypeEnvironment {
  files: Record<string, string>
  modules: Record<string, Record<string, string>>
  imports: Record<string, string>
  libs: string[]
}

interface PositionRequest {
  source: string
  position: number
}

export interface LanguageRequests {
  init: { url: string }
  complete: PositionRequest
  details: PositionRequest & { name: string }
  hover: PositionRequest
  diagnostics: { source: string }
}

export interface EditorCompletion {
  label: string
  type: string
  sortText: string
  apply?: string
  from?: number
  to?: number
}

export interface EditorTypeInfo {
  from: number
  to: number
  signature: string
  documentation: string
}

export interface LanguageResults {
  init: null
  complete: { from: number; to: number; options: EditorCompletion[] } | null
  details: EditorTypeInfo | null
  hover: EditorTypeInfo | null
  diagnostics: { from: number; to: number; severity: 'error' | 'warning' | 'info'; message: string }[]
}

export type LanguageRequest = {
  [K in keyof LanguageRequests]: { id: number; kind: K } & LanguageRequests[K]
}[keyof LanguageRequests]

export type LanguageResponse =
  | { [K in keyof LanguageResults]: { id: number; kind: K; result: LanguageResults[K] } }[keyof LanguageResults]
  | { id: number; kind: 'error'; error: string }
