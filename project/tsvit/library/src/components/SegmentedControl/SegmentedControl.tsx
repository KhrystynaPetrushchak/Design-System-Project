import { useId, useState } from 'react';
import { cx, type Size, type Surface } from '../classes';
import type { Option } from '../Listbox/Listbox';
import styles from './SegmentedControl.module.css';

export interface SegmentProps {
  label: string;
  value: string;
  name: string;
  checked: boolean;
  disabled?: boolean;
  size?: Size;
  surface?: Surface;
  onSelect: (value: string) => void;
}

/** One part of a segmented control. */
export function Segment({
  label,
  value,
  name,
  checked,
  disabled,
  size = 'medium',
  surface = 'light',
  onSelect,
}: SegmentProps) {
  return (
    <label
      className={cx(
        styles.segment,
        styles[size],
        styles[surface],
        `tsvit-text-label-${size}-medium`,
      )}
    >
      <input
        type="radio"
        className={styles.input}
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onSelect(value)}
      />
      <span>{label}</span>
    </label>
  );
}

export interface SegmentedControlProps {
  /** Accessible name of the group. */
  label: string;
  items: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: Size;
  surface?: Surface;
}

export function SegmentedControl({
  label,
  items,
  value,
  defaultValue = items[0]?.value,
  onChange,
  size,
  surface,
}: SegmentedControlProps) {
  const name = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <div role="radiogroup" aria-label={label} className={styles.group}>
      {items.map((item) => (
        <Segment
          key={item.value}
          {...item}
          name={name}
          size={size}
          surface={surface}
          checked={item.value === current}
          onSelect={(next) => {
            setInner(next);
            onChange?.(next);
          }}
        />
      ))}
    </div>
  );
}
