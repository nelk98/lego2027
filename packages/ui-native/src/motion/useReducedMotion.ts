import { useSyncExternalStore } from 'react'
import { AccessibilityInfo } from 'react-native'

let reduced = false
let revision = 0
let subscription: ReturnType<typeof AccessibilityInfo.addEventListener> | undefined
const listeners = new Set<() => void>()

function update(value: boolean) {
  revision++
  if (value === reduced) return
  reduced = value
  for (const notify of listeners) notify()
}

function subscribe(notify: () => void) {
  listeners.add(notify)
  if (listeners.size === 1) {
    subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', update)
    // 异步查询返回前，系统可能已经通知了更新的偏好。
    const initial = revision
    void AccessibilityInfo.isReduceMotionEnabled().then(
      value => {
        if (initial === revision) update(value)
      },
      () => {}
    )
  }
  return () => {
    listeners.delete(notify)
    if (!listeners.size) {
      revision++
      subscription?.remove()
      subscription = undefined
    }
  }
}

const snapshot = () => reduced
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, snapshot, snapshot)
}
