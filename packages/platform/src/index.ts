/** 未找到键返回 null；空字符串是有效值。底层 I/O 错误交由调用方决定是否降级。 */
export interface TextStorage {
  get(key: string): string | null
  set(key: string, value: string): void
  remove(key: string): void
}
