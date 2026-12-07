import { SearchField as NativeSearchField } from 'heroui-native/search-field'
import { nativeInputProps } from '../input/Input.tsx'
import type { InputGroupProps } from '../input-group/InputGroup.tsx'
import { useFieldValue } from '../text-field/useFieldValue.ts'

export interface SearchFieldProps extends Omit<InputGroupProps, 'prefix' | 'suffix'> {
  onClear?: () => void
  clearLabel?: string
}
export function SearchField({
  value,
  defaultValue = '',
  onChangeText,
  onClear,
  clearLabel = '清除搜索',
  ...props
}: SearchFieldProps) {
  const [query, change] = useFieldValue(value, defaultValue, onChangeText)
  return (
    <NativeSearchField value={query} onChange={change} isDisabled={props.disabled} isInvalid={props.invalid}>
      <NativeSearchField.Group>
        <NativeSearchField.SearchIcon />
        <NativeSearchField.Input placeholder="搜索" accessibilityLabel="搜索" {...nativeInputProps(props)} />
        {!props.disabled && props.editable !== false && (
          <NativeSearchField.ClearButton accessibilityLabel={clearLabel} onPress={onClear} />
        )}
      </NativeSearchField.Group>
    </NativeSearchField>
  )
}
