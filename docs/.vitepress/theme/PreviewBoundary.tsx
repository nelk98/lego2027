import { Component, type ReactNode } from 'react'

export class PreviewBoundary extends Component<{ children: ReactNode; settings: object }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidUpdate(previous: Readonly<{ settings: object }>) {
    if (this.state.failed && previous.settings !== this.props.settings) this.setState({ failed: false })
  }
  render() {
    return this.state.failed ? <p role="alert">当前配置无法渲染，请调整属性或重置配置。</p> : this.props.children
  }
}
