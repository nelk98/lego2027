import { useState } from 'react'
import { TagGroup } from '@lego/ui-native'

export default function Demo() {
  const [topics, setTopics] = useState([
    { key: 'news', label: '新闻' },
    { key: 'travel', label: '旅行' },
    { key: 'games', label: '游戏' }
  ])
  return (
    <TagGroup
      items={topics}
      selectionMode="single"
      defaultSelectedKeys={['news']}
      onRemove={key => setTopics(current => current.filter(topic => topic.key !== key))}
    />
  )
}
