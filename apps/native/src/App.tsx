import '../global.css'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { useEffect, useRef, useState } from 'react'
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { accents, accentLabels, createAsyncThemePreferences, defaultTheme, modes, type Theme } from '@lego/core/theme'
import { MobileChoice, MobilePanel, NativeThemeProvider, useNativeColors } from '@lego/ui-native'

import { DisplayDemo } from './DisplayDemo.tsx'
import { FieldsDemo } from './FieldsDemo.tsx'
import { OverlaysDemo } from './OverlaysDemo.tsx'
import { ProDemo } from './ProDemo.tsx'

const sections = ['外观', '展示与反馈', '表单输入', '选择与弹层', 'Pro 组件'] as const
const preferences = createAsyncThemePreferences(AsyncStorage, 'lego.theme')
const appearance = { light: '浅色', dark: '深色' }

export function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemedApp />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

function ThemedApp() {
  const insets = useSafeAreaInsets()
  const [theme, setTheme] = useState<Theme>({ ...defaultTheme })
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('')
  const current = useRef(theme)

  useEffect(() => {
    let active = true
    preferences
      .read()
      .then(saved => {
        if (active) {
          current.current = saved
          setTheme(current.current)
        }
      })
      .catch(() => {
        if (active) setMessage('无法读取设备偏好，已使用默认主题。')
      })
      .finally(() => {
        if (active) setReady(true)
      })
    return () => {
      active = false
    }
  }, [])

  function change(partial: Partial<Theme>) {
    const next = { ...current.current, ...partial }
    current.current = next
    setTheme(next)
    void preferences.write(next).then(saved => {
      if (current.current === next) setMessage(saved ? '已保存到此设备' : '仅本次生效，未能写入设备')
    })
  }

  return (
    <NativeThemeProvider theme={theme} toastInsets={insets}>
      <ThemeLab theme={theme} ready={ready} onChange={change} message={message} />
    </NativeThemeProvider>
  )
}

function ThemeLab({
  theme,
  ready,
  onChange,
  message
}: {
  theme: Theme
  ready: boolean
  onChange: (value: Partial<Theme>) => void
  message: string
}) {
  const colors = useNativeColors()
  const [section, setSection] = useState<(typeof sections)[number]>('外观')
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'} />
      <ScrollView key={section} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text accessibilityRole="header" style={[styles.heading, { color: colors.text }]}>
          原生组件目录
        </Text>
        <View style={styles.options}>
          {sections.map(item => (
            <MobileChoice key={item} label={item} selected={section === item} onChoose={() => setSection(item)} />
          ))}
        </View>
        {section === '展示与反馈' && <DisplayDemo />}
        {section === '表单输入' && <FieldsDemo />}
        {section === '选择与弹层' && <OverlaysDemo />}
        {section === 'Pro 组件' && <ProDemo />}
        {section === '外观' && (
          <>
            <View style={[styles.preview, { backgroundColor: colors.accent }]}>
              <Text style={[styles.previewTitle, { color: colors.onAccent }]}>{accentLabels[theme.accent]}</Text>
              <Text style={{ color: colors.onAccent }}>
                {appearance[theme.mode]} · {theme.accent}
              </Text>
            </View>
            <MobilePanel title="外观">
              <View style={styles.options}>
                {modes.map(mode => (
                  <MobileChoice
                    key={mode}
                    label={appearance[mode]}
                    selected={theme.mode === mode}
                    disabled={!ready}
                    onChoose={() => onChange({ mode })}
                  />
                ))}
              </View>
            </MobilePanel>
            <MobilePanel title="主题色" label={String(accents.length)}>
              <View style={styles.options}>
                {accents.map(accent => (
                  <MobileChoice
                    key={accent}
                    label={accentLabels[accent]}
                    selected={theme.accent === accent}
                    disabled={!ready}
                    onChoose={() => onChange({ accent })}
                  />
                ))}
              </View>
            </MobilePanel>
            {message ? (
              <Text accessibilityLiveRegion="polite" style={{ color: colors.muted }}>
                {message}
              </Text>
            ) : null}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { alignSelf: 'center', width: '100%', maxWidth: 640, padding: 20, gap: 16 },
  heading: { fontSize: 32, fontWeight: '800' },
  preview: { borderRadius: 18, padding: 20, gap: 6 },
  previewTitle: { fontSize: 28, fontWeight: '700' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }
})
