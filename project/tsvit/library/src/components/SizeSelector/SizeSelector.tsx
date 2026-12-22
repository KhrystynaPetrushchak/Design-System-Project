import { useId, useState, type ReactNode } from 'react';
import { cx, type Size, type Surface } from '../classes';
import styles from './SizeSelector.module.css';

export interface SizeOptionProps {
  value: string;
  name: string;
  checked: boolean;
  /** Out of stock. Struck through and announced. */
  disabled?: boolean;
  unavailableText?: string;
  size?: Size;
  surface?: Surface;
  onSelect: (value: string) => void;
}

export function SizeOption({
  value,
  name,
  checked,
  disabled,
  unavailableText = 'out of stock',
  size = 'medium',
  surface = 'light',
  onSelect,
}: SizeOptionProps) {
  return (
    <label
      className={cx(
        styles.option,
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
      <span>
        {value}
        {disabled && <span className="tsvit-visually-hidden">, {unavailableText}</span>}
      </span>
    </label>
  );
}

export interface SizeSelectorProps {
  label: string;
  sizes: { value: string; disabled?: boolean }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  error?: string;
  size?: Size;
  surface?: Surface;
  /** For example a size guide link. */
  help?: ReactNode;
}

export function SizeSelector({
  label,
  sizes,
  value,
  defaultValue,
  onChange,
  error,
  size,
  surface = 'light',
  help,
}: SizeSelectorProps) {
  const name = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <fieldset
      className={cx(styles.group, styles[surface])}
      aria-describedby={error ? `${name}-error` : undefined}
    >
      <legend className="tsvit-text-body-b3-medium">{label}</legend>
      <div className={styles.row}>
        {sizes.map((item) => (
          <SizeOption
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
      {help}
      {error && (
        <p id={`${name}-error`} className={cx(styles.error, 'tsvit-text-body-b5-regular')}>
          {error}
        </p>
      )}
    </fieldset>
  );
}
