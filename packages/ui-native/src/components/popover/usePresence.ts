import { useLayoutEffect, useState } from 'react'
import { Animated, Easing, Platform } from 'react-native'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'

/** 退出完成后才卸载。反向切换会从当前帧继续，旧动画的回调不会移除重新打开的内容。 */
export function usePresence(open: boolean, kind: 'disclosure' | 'popup' | 'toast') {
  const reduced = useReducedMotion()
  const [retained, setRetained] = useState(open)
  const [progress] = useState(() => new Animated.Value(open && (reduced || kind === 'disclosure') ? 1 : 0))
  useLayoutEffect(() => {
    const target = open ? 1 : 0
    if (reduced) {
      progress.setValue(target)
      setRetained(open)
      return
    }
    if (open) setRetained(true)
    const useNativeDriver = kind !== 'disclosure' && Platform.OS !== 'web'
    const motion =
      kind === 'disclosure' || (kind === 'toast' && open)
        ? Animated.spring(progress, {
            toValue: target,
            stiffness: kind === 'disclosure' ? 1600 : 350,
            damping: kind === 'disclosure' ? 140 : 42,
            mass: kind === 'disclosure' ? 4 : 3,
            useNativeDriver,
            overshootClamping: kind === 'disclosure'
          })
        : Animated.timing(progress, {
            toValue: target,
            duration: open ? 200 : 150,
            easing: kind === 'toast' ? Easing.bezier(0.4, 0, 1, 1) : Easing.out(Easing.ease),
            useNativeDriver
          })
    let active = true
    motion.start(({ finished }) => {
      if (active && finished && !open) setRetained(false)
    })
    return () => {
      active = false
      motion.stop()
    }
  }, [open, reduced, progress, kind])
  return { progress, present: open || (!reduced && retained) }
}
