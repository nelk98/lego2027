// 契约测试同步推进至目标状态。浏览器验收使用真实 Animated 时钟检查中间帧。
class Value {
  constructor(private value: number) {}
  setValue(value: number) {
    this.value = value
  }
  stopAnimation(callback?: (current: number) => void) {
    callback?.(this.value)
  }
  interpolate({ inputRange, outputRange }: { inputRange: number[]; outputRange: unknown[] }) {
    return outputRange[this.value >= inputRange[inputRange.length - 1] ? outputRange.length - 1 : 0]
  }
}

function transition(value: Value, { toValue }: { toValue: number }) {
  return {
    start(done?: (result: { finished: boolean }) => void) {
      value.setValue(toValue)
      done?.({ finished: true })
    },
    stop() {}
  }
}

function group(animations: ReturnType<typeof transition>[]) {
  return {
    start(done?: (result: { finished: boolean }) => void) {
      for (const animation of animations) animation.start()
      done?.({ finished: true })
    },
    stop() {
      for (const animation of animations) animation.stop()
    }
  }
}

const linear = (value: number) => value
export const motionMock = {
  Animated: {
    View: 'View',
    Text: 'Text',
    Value,
    timing: transition,
    spring: transition,
    parallel: group,
    sequence: group,
    loop: (animation: ReturnType<typeof transition>) => animation,
    createAnimatedComponent: <T>(component: T) => component
  },
  Easing: {
    linear,
    ease: linear,
    quad: linear,
    cubic: linear,
    out: () => linear,
    inOut: () => linear,
    bezier: () => linear
  },
  AccessibilityInfo: {
    isReduceMotionEnabled: async () => false,
    addEventListener: () => ({ remove() {} })
  }
}
