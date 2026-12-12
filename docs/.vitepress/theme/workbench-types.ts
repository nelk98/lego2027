export interface WorkbenchField {
  name: string
  type: string
  kind: 'boolean' | 'enum' | 'string' | 'number' | 'source'
  options?: (string | number)[]
  binding?: string
}
export type Settings = Record<string, string | number | boolean>
