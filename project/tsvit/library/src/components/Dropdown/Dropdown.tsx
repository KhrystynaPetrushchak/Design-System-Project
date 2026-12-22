import { useId, useState } from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cx } from '../classes';
import { describedBy, Field, type FieldOwnProps } from '../Field/Field';
import styles from '../Field/Field.module.css';
import { DropdownList, useListbox, type Option } from '../Listbox/Listbox';

export interface DropdownProps extends FieldOwnProps {
  options: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  leadingIcon?: IconName;
  disabled?: boolean;
  readOnly?: boolean;
}

/** One choice from a short list. */
export function Dropdown({
  options,
  value,
  defaultValue,
  onChange,
  placeholder,
  leadingIcon,
  disabled,
  readOnly,
  ...field
}: DropdownProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const chosen = options.find((option) => option.value === current);
  const choose = (next: string) => {
    setInner(next);
    onChange?.(next);
  };
  const list = useListbox(options, (item) => choose(item.value));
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
              items={options}
              size={field.size}
              labelledBy={`${id}-label`}
              activeIndex={list.active}
              selected={current ? [current] : []}
              onSelect={(next) => {
                choose(next);
                list.close();
              }}
            />
          </div>
        )
      }
    >
      {leadingIcon && <Icon name={leadingIcon} />}
      <button
        id={id}
        type="button"
        role="combobox"
        className={cx(styles.input, styles.select, !chosen && styles.placeholder)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={list.open}
        aria-controls={list.open ? listId : undefined}
        aria-activedescendant={list.active >= 0 ? `${listId}-${list.active}` : undefined}
        aria-invalid={field.error ? true : undefined}
        aria-readonly={readOnly || undefined}
        aria-describedby={describedBy(id, field.helperText, field.error)}
        onClick={() => !readOnly && (list.open ? list.close() : list.openAt(current))}
        onBlur={list.close}
        onKeyDown={(event) => {
          if (list.onKey(event) || readOnly) return;
          if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
            event.preventDefault();
            list.openAt(current);
          }
        }}
      >
        {chosen?.label ?? placeholder ?? ''}
      </button>
      <Icon name={list.open ? 'chevron-up' : 'chevron-down'} />
    </Field>
  );
}
