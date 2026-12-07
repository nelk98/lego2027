import { createContext, useContext, useMemo, type ReactNode } from 'react'
import type { Insets } from 'react-native'
import { HeroUINativeProvider } from 'heroui-native/provider'
import { ScopedTheme, ScopedVariables } from 'uniwind'
import { defaultTheme, type Theme } from '@lego/core/theme'
import { getNativeComponentTheme } from '@lego/styles/native'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { ToastHost } from '../toast/ToastHost.ts'

const NativeColors = createContext<ReturnType<typeof getNativeComponentTheme> | null>(null)
const defaults = getNativeComponentTheme(defaultTheme)

/** 统一 Lego 主题与官方组件使用的强调色。嵌套时只覆盖当前子树，浮层宿主由最外层提供。 */
export function NativeThemeProvider({
  theme,
  children,
  toastInsets
}: {
  theme: Theme
  children?: ReactNode
  /** 最外层通知视口距离宿主边缘的安全区。 */
  toastInsets?: Insets
}) {
  const outer = useContext(NativeColors)
  const reduced = useReducedMotion()
  const colors = useMemo(() => getNativeComponentTheme(theme), [theme.mode, theme.accent])
  const overrides = useMemo(
    () => ({
      '--accent': colors.accent,
      '--accent-foreground': colors.onAccent
    }),
    [colors]
  )
  return (
    <NativeColors.Provider value={colors}>
      <ScopedTheme theme={theme.mode}>
        <ScopedVariables variables={overrides}>
          {outer ? (
            <>{children}</>
          ) : (
            <HeroUINativeProvider
              config={{
                animation: reduced ? 'disable-all' : undefined,
                devInfo: { stylingPrinciples: false },
                toast: {
                  insets: {
                    top: (toastInsets?.top ?? 0) + 12,
                    bottom: (toastInsets?.bottom ?? 0) + 12,
                    left: (toastInsets?.left ?? 0) + 12,
                    right: (toastInsets?.right ?? 0) + 12
                  }
                }
              }}
            >
              <ToastHost.Provider value={true}>{children}</ToastHost.Provider>
            </HeroUINativeProvider>
          )}
        </ScopedVariables>
      </ScopedTheme>
    </NativeColors.Provider>
  )
}
export function useNativeColors() {
  return useContext(NativeColors) ?? defaults
}
