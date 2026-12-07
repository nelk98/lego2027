import { useState } from 'react'
import { SearchField } from '@lego/ui-web'

export default function Demo() {
  const [query, setQuery] = useState('')
  return (
    <>
      <SearchField label="关键词" onSubmit={setQuery} />
      <output>{query}</output>
    </>
  )
}
