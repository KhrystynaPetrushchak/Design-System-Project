import { useState } from 'react';
import { cx, type Size, type Surface } from '../classes';
import { fieldText } from '../Field/Field';
import { InlineButton } from '../Field/InlineButton';
import styles from './QuantityStepper.module.css';

export interface QuantityStepperProps {
  label?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  size?: Size;
  surface?: Surface;
  decreaseLabel?: string;
  increaseLabel?: string;
}

export function QuantityStepper({
  label = 'Quantity',
  value,
  defaultValue = 1,
  min = 1,
  max = 99,
  onChange,
  disabled,
  size = 'medium',
  surface = 'light',
  decreaseLabel = 'Decrease quantity',
  increaseLabel = 'Increase quantity',
}: QuantityStepperProps) {
  const [inner, setInner] = useState(defaultValue);
  const [draft, setDraft] = useState<string | null>(null);
  const current = value ?? inner;
  const set = (next: number) => {
    const clamped = Math.max(min, Math.min(max, next));
    setInner(clamped);
    if (clamped !== current) onChange?.(clamped);
  };
  const commit = () => {
    if (draft) set(Number(draft));
    setDraft(null);
  };
  return (
    <div
      role="group"
      aria-label={label}
      className={cx(styles.stepper, styles[size], styles[surface], disabled && styles.disabled)}
    >
      <InlineButton
        icon="minus"
        label={decreaseLabel}
        disabled={disabled || current <= min}
        onClick={() => set(current - 1)}
      />
      <input
        className={cx(styles.value, `tsvit-text-body-${fieldText[size]}-regular`)}
        role="spinbutton"
        inputMode="numeric"
        aria-label={label}
        aria-valuenow={current}
        aria-valuemin={min}
        aria-valuemax={max}
        value={draft ?? current}
        disabled={disabled}
        onChange={(event) => setDraft(event.target.value.replace(/\D/g, ''))}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === 'Enter') commit();
          if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault();
            setDraft(null);
            set(current + (event.key === 'ArrowUp' ? 1 : -1));
          }
        }}
      />
      <InlineButton
        icon="plus"
        label={increaseLabel}
        disabled={disabled || current >= max}
        onClick={() => set(current + 1)}
      />
      <span role="status" className="tsvit-visually-hidden">
        {label}: {current}
      </span>
    </div>
  );
}
