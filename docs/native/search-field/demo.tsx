import { useState } from 'react'
import { SearchField } from '@lego/ui-native'

export default function Demo() {
  const [query, setQuery] = useState('')
  return (
    <SearchField
      value={query}
      onChangeText={setQuery}
      placeholder="Search..."
      accessibilityLabel="Search"
      clearLabel="Clear search"
    />
  )
}
