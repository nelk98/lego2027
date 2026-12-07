import '../global.css'
import { defaultTheme } from '@lego/core/theme'
import { NativeThemeProvider } from '@lego/ui-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'

function Content() {
  const insets = useSafeAreaInsets()
  return <NativeThemeProvider theme={defaultTheme} toastInsets={insets} />
}

export function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Content />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
