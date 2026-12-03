/** 页码从 1 开始，越界请求收敛到有效页。空列表仍返回第 1 页，页数和偏移量均为 0。 */
export function paginate(total: number, size: number, requested = 1) {
  if (![total, size, requested].every(Number.isSafeInteger) || size < 1 || total < 0)
    throw new RangeError('Expected integer pagination inputs, total >= 0 and size >= 1')
  const pages = Math.ceil(total / size)
  const page = Math.max(1, Math.min(requested, pages))
  return { page, pages, offset: (page - 1) * size }
}
