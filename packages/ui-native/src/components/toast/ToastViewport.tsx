import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { StyleSheet, View, type Insets } from 'react-native'

type Entry = { placement: 'top' | 'bottom'; content: ReactNode }
type UpdateToast = (id: string, entry?: Entry) => void
export const ToastHost = createContext<UpdateToast | undefined>(undefined)

/** 只在最外层主题下挂载，保持嵌套主题及原有布局不变。 */
export function ToastViewport({ children, insets }: { children: ReactNode; insets?: Insets }) {
  const parent = useContext(ToastHost)
  const [entries, setEntries] = useState<ReadonlyMap<string, Entry>>(() => new Map())
  const update = useCallback<UpdateToast>((id, entry) => {
    setEntries(old => {
      if (!entry && !old.has(id)) return old
      const next = new Map(old)
      if (entry) next.set(id, entry)
      else next.delete(id)
      return next
    })
  }, [])
  if (parent) return <>{children}</>
  return (
    <ToastHost.Provider value={update}>
      {children}
      {(['top', 'bottom'] as const).map(edge => {
        const visible = [...entries].filter(([, entry]) => entry.placement === edge)
        if (!visible.length) return null
        return (
          <View
            key={edge}
            pointerEvents="box-none"
            style={[
              styles.stack,
              {
                [edge]: 12 + (insets?.[edge] ?? 0),
                left: 12 + (insets?.left ?? 0),
                right: 12 + (insets?.right ?? 0)
              }
            ]}
          >
            {visible.map(([id, entry]) => (
              <View key={id} style={styles.item} pointerEvents="box-none">
                {entry.content}
              </View>
            ))}
          </View>
        )
      })}
    </ToastHost.Provider>
  )
}
const styles = StyleSheet.create({
  stack: { position: 'absolute', zIndex: 1000, elevation: 10, gap: 6, alignItems: 'center' },
  item: { width: '100%', maxWidth: 520 }
})
