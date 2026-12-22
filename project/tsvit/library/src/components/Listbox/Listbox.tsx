import { useState, type KeyboardEvent, type Ref } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { fieldText } from '../Field/Field';
import styles from './Listbox.module.css';

export interface Option {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ListItemProps {
  id?: string;
  label: string;
  selected?: boolean;
  /** Highlighted by the keyboard. */
  active?: boolean;
  disabled?: boolean;
  multiple?: boolean;
  size?: Size;
  surface?: Surface;
  onSelect?: () => void;
  ref?: Ref<HTMLLIElement>;
}

/** One option row. Use it inside DropdownList. */
export function ListItem({
  label,
  selected = false,
  active,
  disabled,
  multiple,
  size = 'medium',
  surface = 'light',
  onSelect,
  ...rest
}: ListItemProps) {
  return (
    // Keyboard handling lives on the combobox that owns the list.
    <li
      {...rest}
      role="option"
      aria-selected={selected}
      aria-disabled={disabled || undefined}
      data-active={active || undefined}
      className={cx(
        styles.option,
        styles[size],
        styles[surface],
        multiple && styles.multiple,
        `tsvit-text-body-${fieldText[size]}-regular`,
      )}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => !disabled && onSelect?.()}
    >
      {multiple && (
        <span className={styles.check} aria-hidden="true">
          {selected && <Icon name="check" />}
        </span>
      )}
      <span className={styles.text}>{label}</span>
      {!multiple && selected && <Icon name="check" />}
    </li>
  );
}

export interface DropdownListProps {
  id: string;
  items: Option[];
  selected: string[];
  onSelect: (value: string) => void;
  activeIndex?: number;
  multiple?: boolean;
  size?: Size;
  /** Accessible name when no other element labels the list. */
  label?: string;
  labelledBy?: string;
}

/** The panel of options under a dropdown or combobox. Scrolls after seven rows. */
export function DropdownList({
  id,
  items,
  selected,
  onSelect,
  activeIndex,
  multiple,
  size = 'medium',
  label,
  labelledBy,
}: DropdownListProps) {
  return (
    <ul
      id={id}
      role="listbox"
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-multiselectable={multiple || undefined}
      className={cx(styles.panel, styles.list, styles[size])}
    >
      {items.map((item, index) => (
        <ListItem
          key={item.value}
          id={`${id}-${index}`}
          ref={index === activeIndex ? (node) => node?.scrollIntoView({ block: 'nearest' }) : null}
          label={item.label}
          disabled={item.disabled}
          multiple={multiple}
          size={size}
          selected={selected.includes(item.value)}
          active={index === activeIndex}
          onSelect={() => onSelect(item.value)}
        />
      ))}
    </ul>
  );
}

/** Keyboard behaviour shared by the dropdown, combobox and search field. */
export function useListbox(items: Option[], choose: (item: Option) => void) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const enabled = items.map((item, i) => (item.disabled ? -1 : i)).filter((i) => i >= 0);
  const move = (step: number) => {
    const at = enabled.indexOf(active);
    const next = at < 0 ? (step > 0 ? 0 : enabled.length - 1) : at + step;
    setActive(enabled[Math.max(0, Math.min(enabled.length - 1, next))] ?? -1);
  };
  const close = () => {
    setOpen(false);
    setActive(-1);
  };
  const openAt = (value?: string) => {
    const at = items.findIndex((item) => item.value === value);
    setOpen(true);
    setActive(at >= 0 ? at : (enabled[0] ?? -1));
  };
  /** Returns true when the key was used. */
  const onKey = (event: KeyboardEvent) => {
    if (!open) return false;
    if (event.key === 'ArrowDown') move(1);
    else if (event.key === 'ArrowUp') move(-1);
    else if (event.key === 'Home') setActive(enabled[0] ?? -1);
    else if (event.key === 'End') setActive(enabled[enabled.length - 1] ?? -1);
    else if (event.key === 'Escape') close();
    else if (event.key === 'Enter' && items[active]) {
      choose(items[active]);
      close();
    } else return false;
    event.preventDefault();
    return true;
  };
  return { open, active, setOpen, setActive, openAt, close, onKey };
}
