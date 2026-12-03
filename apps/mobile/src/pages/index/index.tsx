import { useState } from 'react'
import { getEnv, ENV_TYPE } from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { accents, accentLabels, modes, createThemePreferences, type Theme } from '@lego/core/theme'
import { createTaroStorage } from '@lego/platform/taro'
import { MobileChoice, MobilePanel } from '@lego/ui-mobile'

const preferences = createThemePreferences(createTaroStorage, 'lego.theme')
const appearances = { light: '浅色', dark: '深色' }

export default function ThemeLab() {
  const [theme, setTheme] = useState(preferences.read)
  const [status, setStatus] = useState('偏好会保存在此设备')

  function apply(change: Partial<Theme>) {
    const next = { ...theme, ...change }
    setTheme(next)
    setStatus(preferences.write(next) ? '已保存到此设备' : '仅本次生效，未能写入设备')
  }
  return (
    <View className={`lego-theme lego-${theme.accent} lego-${theme.mode} lab`}>
      <View className="lab-inner">
        <View className="lab-brand flex items-center justify-between">
          <Text>Lego 移动组件</Text>
          <Text>{getEnv() === ENV_TYPE.WEAPP ? '微信小程序' : 'H5'}</Text>
        </View>
        <Text className="lab-title">主题实验室</Text>
        <Text className="lab-description text-lego-muted">选择主题色和外观，偏好会保存到当前设备。</Text>
        <View className="lab-preview">
          <Text className="lab-preview-label">主题预览</Text>
          <Text className="lab-preview-title">{accentLabels[theme.accent]}</Text>
          <Text className="lab-preview-meta">
            {appearances[theme.mode]}界面　/　{theme.accent.toUpperCase()}
          </Text>
          <View className="lab-art">
            <View className="lab-ring" />
            <View className="lab-ring lab-ring-small" />
          </View>
        </View>
        <MobilePanel title="主题色">
          <View className="lab-options lab-colors flex">
            {accents.map(accent => (
              <MobileChoice
                key={accent}
                label={accentLabels[accent]}
                selected={theme.accent === accent}
                onChoose={() => apply({ accent })}
              />
            ))}
          </View>
        </MobilePanel>
        <MobilePanel title="外观">
          <View className="lab-options flex">
            {modes.map(mode => (
              <MobileChoice
                key={mode}
                label={appearances[mode]}
                selected={theme.mode === mode}
                onChoose={() => apply({ mode })}
              />
            ))}
          </View>
        </MobilePanel>
        <Text className="lab-status text-lego-muted">{status}</Text>
      </View>
    </View>
  )
}
