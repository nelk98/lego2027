export interface WorkbenchField {
  name: string
  type: string
  category: 'props' | 'attrs' | 'events'
  kind: 'boolean' | 'enum' | 'string' | 'number' | 'source'
  options?: (string | number)[]
}
export type Settings = Record<string, string | number | boolean>
