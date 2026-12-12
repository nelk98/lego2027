import { useCallback, useState, type ComponentType, type Context } from 'react'
import type { Documented } from './ComponentWorkbench.ts'
import { PreviewBoundary } from './PreviewBoundary.tsx'
import { WorkbenchFields } from './WorkbenchFields.tsx'
import { WorkbenchFrame } from './WorkbenchFrame.tsx'
import { WorkbenchLayout } from './WorkbenchLayout.tsx'
import { useWorkbenchDraft, type Inspection } from './use-workbench-draft.ts'
import type { Settings, WorkbenchField } from './workbench-types.ts'

export function Workbench({
  fields,
  documented,
  slug,
  component,
  source,
  inspection,
  demo
}: {
  fields: WorkbenchField[]
  documented: Documented
  slug: string
  component: string
  source: string
  inspection: Inspection
  demo?: { default: ComponentType; Settings: Context<Settings> }
}) {
  const draft = useWorkbenchDraft(source, component, demo ? '@lego/ui-web' : '@lego/ui-native', inspection)
  const [result, setResult] = useState<{ revision: number; error?: string }>()
  const onResult = useCallback((revision: number, error?: string) => setResult({ revision, error }), [])
  const runtimeError = result?.revision === draft.preview.revision ? result.error : ''
  const error = draft.compileError || runtimeError || draft.loadingError
  const location = draft.compileError.match(/\((\d+):(\d+)\)/)
  const waitingForFrame = (!demo || draft.preview.code !== null) && result?.revision !== draft.preview.revision

  return (
    <WorkbenchLayout
      component={component}
      native={!demo}
      updating={!error && (draft.pending || waitingForFrame)}
      dirty={draft.dirty}
      changedFields={draft.changedFields}
      reset={draft.reset}
      resetFields={draft.resetFields}
      preview={
        demo && draft.preview.code === null ? (
          <PreviewBoundary settings={draft.preview.settings}>
            <demo.Settings.Provider value={draft.preview.settings}>
              <demo.default />
            </demo.Settings.Provider>
          </PreviewBoundary>
        ) : (
          <WorkbenchFrame slug={slug} native={!demo} preview={draft.preview} onResult={onResult} />
        )
      }
      fields={
        <>
          <fieldset
            className="bench-fields-body"
            hidden={!draft.inspection.found}
            disabled={draft.pending || Boolean(draft.compileError)}
            aria-busy={draft.pending}
          >
            <WorkbenchFields
              fields={fields}
              documented={documented}
              bindings={draft.inspection.bindings}
              settings={draft.settings}
              onChange={draft.changeField}
            />
          </fieldset>
          {!draft.inspection.found && (
            <p className="bench-notice" role="status">
              {draft.compileError ? '请在代码面板修正示例。' : '当前代码中找不到可配置的 ' + component + ' 组件。'}
            </p>
          )}
        </>
      }
      code={
        <>
          {error && (
            <p role="alert" className="bench-error">
              {location && <strong>第 {location[1]} 行 · </strong>}
              {error}
            </p>
          )}
          {draft.Editor ? (
            <draft.Editor
              platform={demo ? 'web' : 'native'}
              source={draft.source}
              onEdit={draft.edit}
              error={draft.compileError}
              errorLine={location ? Number(location[1]) : undefined}
            />
          ) : (
            !draft.loadingError && (
              <p className="bench-notice" role="status">
                正在加载编辑器…
              </p>
            )
          )}
        </>
      }
    />
  )
}
