import { useId, useState } from 'react'
import { Button } from '@lego/ui-web'
import { FieldExamples } from '../../../.vitepress/theme/FieldExamples.tsx'
import { sampleCode, samples, type ButtonField, type ButtonSample } from '../api.ts'

export default function ButtonFieldPreview({ field }: { field: ButtonField }) {
  const formId = useId()
  const [count, setCount] = useState(0)
  const [formStatus, setFormStatus] = useState('')
  const isEvent = field === 'onClick' || field === 'onPress'
  function increment() {
    setCount(n => n + 1)
  }

  const items: readonly ButtonSample[] = samples[field]
  const usage = sampleCode(items.find(item => item.value === 'medium' || item.value === 'true') ?? items[0])

  return (
    <>
      {field === 'type' && (
        <form
          id={formId}
          onSubmit={event => {
            event.preventDefault()
            setFormStatus('表单已提交')
          }}
          onReset={() => setFormStatus('表单已重置')}
        />
      )}
      <FieldExamples
        field={field}
        examples={items}
        usage={usage}
        status={isEvent ? `已触发 ${count} 次` : formStatus}
        renderControl={item => {
          return (
            <Button
              {...item.props}
              form={field === 'type' ? formId : undefined}
              onClick={field === 'onClick' ? increment : undefined}
              onPress={
                field === 'onPress'
                  ? increment
                  : field === 'type' && item.value === 'button'
                    ? () => setFormStatus('已触发普通操作')
                    : undefined
              }
            />
          )
        }}
      />
    </>
  )
}
