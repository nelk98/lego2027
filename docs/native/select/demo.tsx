import { useState } from 'react'
import { Select } from '@lego/ui-native'

export default function Demo() {
  const [scope, setScope] = useState('private')
  return (
    <Select
      label="可见范围"
      value={scope}
      onValueChange={setScope}
      options={[
        { value: 'private', label: '仅自己', description: '只在个人列表中显示' },
        { value: 'team', label: '团队成员', description: '团队中的成员均可查看' }
      ]}
    />
  )
}
