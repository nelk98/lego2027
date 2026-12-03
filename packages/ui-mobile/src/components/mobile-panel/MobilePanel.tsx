import { Text, View } from '@tarojs/components'
import type { ReactNode } from 'react'
import type { MobilePanelProps as PanelContract } from '@lego/shared/mobile-controls'

export type MobilePanelProps = PanelContract<ReactNode>

export function MobilePanel({ title, label, children }: MobilePanelProps) {
  return (
    <View className="lego-panel">
      <View className="lego-panel-heading">
        <Text className="lego-panel-title">{title}</Text>
        {label && <Text className="lego-panel-label">{label}</Text>}
      </View>
      {children}
    </View>
  )
}
