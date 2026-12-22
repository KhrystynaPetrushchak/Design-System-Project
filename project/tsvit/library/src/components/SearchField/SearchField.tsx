import { useId, useState } from 'react';
import { Icon } from '../../icons/Icon';
import { describedBy, Field, type FieldOwnProps } from '../Field/Field';
import styles from '../Field/Field.module.css';
import { InlineButton } from '../Field/InlineButton';
import { useListbox, type Option } from '../Listbox/Listbox';
import { SearchResults } from './SearchResults';

export interface SearchFieldProps extends FieldOwnProps {
  value?: string;
  defaultValue?: string;
  onChange?: (query: string) => void;
  onSearch?: (query: string) => void;
  /** When set, a results panel opens while there is text. */
  results?: Option[];
  onSelect?: (value: string) => void;
  loading?: boolean;
  placeholder?: string;
  disabled?: boolean;
  clearLabel?: string;
}

export function SearchField({
  value,
  defaultValue = '',
  onChange,
  onSearch,
  results,
  onSelect,
  loading,
  placeholder,
  disabled,
  clearLabel = 'Clear search',
  ...field
}: SearchFieldProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const items = results ?? [];
  const list = useListbox(items, (item) => onSelect?.(item.value));
  const listId = `${id}-list`;
  const open = results !== undefined && list.open && current !== '';
  const change = (next: string) => {
    setInner(next);
    onChange?.(next);
    list.setOpen(next !== '');
    list.setActive(-1);
  };
  return (
    <Field
      {...field}
      id={id}
      disabled={disabled}
      popup={
        open && (
          <div className={styles.popup}>
            <SearchResults
              id={listId}
              items={items}
              loading={loading}
              activeIndex={list.active}
              onSelect={(next) => {
                onSelect?.(next);
                list.close();
              }}
            />
          </div>
        )
      }
    >
      <Icon name="search" />
      <input
        id={id}
        type="search"
        className={styles.input}
        role={results ? 'combobox' : undefined}
        aria-expanded={results ? open : undefined}
        aria-controls={open ? listId : undefined}
        aria-autocomplete={results ? 'list' : undefined}
        aria-activedescendant={list.active >= 0 ? `${listId}-${list.active}` : undefined}
        aria-invalid={field.error ? true : undefined}
        aria-describedby={describedBy(id, field.helperText, field.error)}
        value={current}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        onChange={(event) => change(event.target.value)}
        onBlur={list.close}
        onKeyDown={(event) => {
          if (open && list.onKey(event)) return;
          if (event.key === 'Enter') onSearch?.(current);
          if (event.key === 'Escape') change('');
          if (event.key === 'ArrowDown' && results && current) list.openAt();
        }}
      />
      {current && !disabled && (
        <InlineButton icon="close" label={clearLabel} onClick={() => change('')} />
      )}
    </Field>
  );
}
