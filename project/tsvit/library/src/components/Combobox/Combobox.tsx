import { useId, useState } from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cx } from '../classes';
import { describedBy, Field, type FieldOwnProps } from '../Field/Field';
import styles from '../Field/Field.module.css';
import { DropdownList, useListbox, type Option } from '../Listbox/Listbox';

export interface ComboboxProps extends FieldOwnProps {
  options: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  leadingIcon?: IconName;
  disabled?: boolean;
  readOnly?: boolean;
  emptyText?: string;
  /** Read to screen readers while the list is open. */
  countText?: (count: number) => string;
}

/** Type to filter a long list, then pick one. */
export function Combobox({
  options,
  value,
  defaultValue,
  onChange,
  placeholder,
  leadingIcon,
  disabled,
  readOnly,
  emptyText = 'No matches',
  countText = (count) => `${count} options`,
  ...field
}: ComboboxProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const [query, setQuery] = useState<string | null>(null);
  const current = value ?? inner;
  const chosen = options.find((option) => option.value === current);
  const matches = query
    ? options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()))
    : options;
  const choose = (next: string) => {
    setInner(next);
    setQuery(null);
    onChange?.(next);
  };
  const list = useListbox(matches, (item) => choose(item.value));
  const listId = `${id}-list`;
  return (
    <Field
      {...field}
      id={id}
      disabled={disabled}
      readOnly={readOnly}
      popup={
        list.open && (
          <div className={styles.popup}>
            <DropdownList
              id={listId}
              items={matches}
              size={field.size}
              labelledBy={`${id}-label`}
              activeIndex={list.active}
              selected={current ? [current] : []}
              onSelect={(next) => {
                choose(next);
                list.close();
              }}
            />
            {matches.length === 0 && (
              <p className={cx(styles.empty, 'tsvit-text-body-b3-regular')}>{emptyText}</p>
            )}
          </div>
        )
      }
    >
      {leadingIcon && <Icon name={leadingIcon} />}
      <input
        id={id}
        role="combobox"
        className={styles.input}
        autoComplete="off"
        value={query ?? chosen?.label ?? ''}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        aria-autocomplete="list"
        aria-expanded={list.open}
        aria-controls={list.open ? listId : undefined}
        aria-activedescendant={list.active >= 0 ? `${listId}-${list.active}` : undefined}
        aria-invalid={field.error ? true : undefined}
        aria-describedby={describedBy(id, field.helperText, field.error)}
        onClick={() => !readOnly && list.openAt(current)}
        onBlur={() => {
          list.close();
          setQuery(null);
        }}
        onChange={(event) => {
          setQuery(event.target.value);
          list.setOpen(true);
          list.setActive(-1);
        }}
        onKeyDown={(event) => {
          if (list.onKey(event) || readOnly) return;
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            list.openAt(current);
          }
        }}
      />
      <Icon name={list.open ? 'chevron-up' : 'chevron-down'} />
      <span role="status" className="tsvit-visually-hidden">
        {list.open ? countText(matches.length) : ''}
      </span>
    </Field>
  );
}
