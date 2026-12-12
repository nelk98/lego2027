import { useCallback, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import {
  ArrowsExpand,
  ArrowRotateLeft,
  ChevronsCollapseUpRight,
  Cube,
  Display,
  Sliders,
  Smartphone
} from '@gravity-ui/icons'
import { Button } from '@lego/ui-web'
import { UNSAFE_PortalProvider } from 'react-aria/PortalProvider'
import { WorkbenchSplitter } from './WorkbenchSplitter.tsx'
import './workbench.scss'

interface LayoutProps {
  component: string
  native: boolean
  updating: boolean
  dirty: boolean
  changedFields: boolean
  reset: () => void
  resetFields: () => void
  preview: ReactNode
  fields: ReactNode
  code: ReactNode
}

export function WorkbenchLayout({
  component,
  native,
  updating,
  dirty,
  changedFields,
  reset,
  resetFields,
  preview,
  fields,
  code
}: LayoutProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const expandButton = useRef<HTMLButtonElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [stacked, setStacked] = useState(false)
  const [previewShare, setPreviewShare] = useState(native ? 44 : 32)
  const [fieldsWidth, setFieldsWidth] = useState(37)
  const [fieldsHeight, setFieldsHeight] = useState(42)
  const previewId = useId()
  const fieldsId = useId()
  const backdropDown = useRef(false)
  const PlatformIcon = native ? Smartphone : Display
  const ExpandIcon = expanded ? ChevronsCollapseUpRight : ArrowsExpand
  const expandLabel = expanded ? '收起' : '放大'

  useLayoutEffect(() => {
    const node = dialog.current!
    const measure = () => setStacked(node.clientWidth < 600)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // 让同一个原生 dialog 进入顶层，避免搬动 DOM 时 iframe 重载或编辑器丢失撤销历史。
  function toggleExpanded(open: boolean) {
    const node = dialog.current!
    if (open === node.matches(':modal')) return
    node.close()
    if (open) node.showModal()
    else node.open = true
    setExpanded(open)
    expandButton.current?.focus({ preventScroll: true })
  }

  const overlayContainer = useCallback(() => dialog.current, [])
  const fieldsShare = stacked ? fieldsHeight : fieldsWidth
  const proportions = {
    '--bench-preview-track': previewShare + 'fr',
    '--bench-tools-track': 100 - previewShare + 'fr',
    '--bench-fields-track': fieldsShare + 'fr',
    '--bench-code-track': 100 - fieldsShare + 'fr'
  } as CSSProperties

  return (
    <dialog
      ref={dialog}
      open
      role={expanded ? 'dialog' : 'group'}
      aria-label={component + ' 演练场'}
      aria-modal={expanded || undefined}
      className="bench-workspace"
      data-platform={native ? 'native' : 'web'}
      data-stacked={stacked}
      style={proportions}
      onCancel={event => {
        event.preventDefault()
        toggleExpanded(false)
      }}
      onPointerDown={event => {
        const rect = event.currentTarget.getBoundingClientRect()
        backdropDown.current =
          expanded &&
          event.target === event.currentTarget &&
          (event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom)
      }}
      onClick={event => {
        if (backdropDown.current && event.target === event.currentTarget) toggleExpanded(false)
        backdropDown.current = false
      }}
    >
      <header className="bench-toolbar">
        <div className="bench-identity">
          <span className="bench-component-icon">
            <Cube width={16} height={16} aria-hidden="true" />
          </span>
          <strong title={component}>{component}</strong>
          <span className="bench-platform">
            <PlatformIcon width={14} height={14} aria-hidden="true" />
            {native ? 'Native 预览' : 'Web 预览'}
          </span>
        </div>
        <div className="bench-tools">
          <span className="bench-reset-wrap" title="恢复示例">
            <Button
              size="small"
              variant="ghost"
              className="bench-reset"
              aria-label="恢复示例"
              disabled={!dirty}
              onPress={reset}
              icon={<ArrowRotateLeft width={15} height={15} />}
            />
          </span>
          <Button
            ref={expandButton}
            aria-haspopup={expanded ? undefined : 'dialog'}
            size="small"
            variant="secondary"
            className="bench-expand"
            onPress={() => toggleExpanded(!expanded)}
            icon={<ExpandIcon width={15} height={15} />}
          >
            {expandLabel}
          </Button>
        </div>
      </header>
      <div className="bench-layout">
        <section className="bench-preview" id={previewId} aria-label="实时预览">
          {updating && (
            <small className="bench-updating" role="status">
              正在更新…
            </small>
          )}
          <div className="bench-stage">
            <UNSAFE_PortalProvider getContainer={expanded ? overlayContainer : undefined}>
              {preview}
            </UNSAFE_PortalProvider>
          </div>
        </section>
        <WorkbenchSplitter
          axis="y"
          value={previewShare}
          onChange={setPreviewShare}
          min={18}
          max={62}
          controls={previewId}
          label="调整预览高度"
        />
        <div className="bench-bottom">
          <section className="bench-fields-panel" id={fieldsId} aria-label="属性">
            <header className="bench-fields-heading">
              <span>
                <Sliders width={15} height={15} aria-hidden="true" />
                属性
              </span>
              <Button
                size="small"
                variant="ghost"
                onPress={resetFields}
                disabled={!changedFields}
                aria-label="重置配置"
              >
                重置
              </Button>
            </header>
            {fields}
          </section>
          <WorkbenchSplitter
            axis={stacked ? 'y' : 'x'}
            value={fieldsShare}
            onChange={stacked ? setFieldsHeight : setFieldsWidth}
            min={stacked ? 22 : 27}
            max={stacked ? 64 : 60}
            controls={fieldsId}
            label="调整属性面板尺寸"
          />
          <section className="bench-code-panel" aria-label="代码">
            {code}
          </section>
        </div>
      </div>
    </dialog>
  )
}
