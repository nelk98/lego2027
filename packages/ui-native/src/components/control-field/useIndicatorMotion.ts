import { useLayoutEffect, useRef, useState } from 'react'
import { Animated, Easing, Platform } from 'react-native'

export const fieldNativeDriver = Platform.OS !== 'web'
type Spring = Pick<Animated.SpringAnimationConfig, 'damping' | 'stiffness' | 'mass'>

/** 值在切换方向时接续当前帧，首次渲染直接使用字段当前的状态。 */
export function useIndicatorMotion(
  target: number,
  reduced: boolean,
  transition: number | Spring,
  easing?: (t: number) => number,
  delay = 0
) {
  const [value] = useState(() => new Animated.Value(target))
  const previous = useRef(target)
  useLayoutEffect(() => {
    if (reduced) value.setValue(target)
    else if (previous.current !== target) {
      const config = { toValue: target, useNativeDriver: fieldNativeDriver, isInteraction: false }
      const animation =
        typeof transition === 'number'
          ? Animated.timing(value, {
              ...config,
              duration: transition,
              delay,
              easing: easing ?? Easing.inOut(Easing.quad)
            })
          : Animated.spring(value, { ...config, ...transition })
      previous.current = target
      animation.start()
      return () => animation.stop()
    }
    previous.current = target
  }, [target, value, reduced, transition, easing, delay])
  return value
}
