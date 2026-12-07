import { useState } from 'react'
import { File, Folder } from '@gravity-ui/icons'
import { ListView } from '@lego/ui-web'

const files = [
  { key: 1, title: '文档', description: '2 天前更新', icon: <Folder /> },
  { key: 2, title: '照片', description: '1 周前更新', icon: <Folder /> },
  { key: 3, title: 'README.md', description: '3 小时前更新', icon: <File /> },
  { key: 4, title: 'package.json', description: '昨天更新', icon: <File /> },
  { key: 5, title: 'src', description: '刚刚更新', icon: <Folder /> },
  { key: 6, title: '.gitignore', description: '2 周前更新', icon: <File /> }
]

export default function Demo() {
  const [selected, setSelected] = useState<number[]>([])
  return (
    <div style={{ width: '100%', maxWidth: 448 }}>
      <ListView
        aria-label="文件"
        items={files}
        selectionMode="multiple"
        selectedKeys={selected}
        onSelectionChange={setSelected}
      />
    </div>
  )
}
