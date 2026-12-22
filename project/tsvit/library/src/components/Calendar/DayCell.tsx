import type { ButtonHTMLAttributes } from 'react';
import { cx, type Size, type Surface } from '../classes';
import { fieldText } from '../Field/Field';
import styles from './Calendar.module.css';

export interface DayCellProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  day: number;
  /** The full date, read by screen readers. */
  label: string;
  selected?: boolean;
  today?: boolean;
  inRange?: boolean;
  /** A day of the neighbouring month. */
  outside?: boolean;
  size?: Size;
  surface?: Surface;
}

export function DayCell({
  day,
  label,
  selected,
  today,
  inRange,
  outside,
  size = 'medium',
  surface = 'light',
  disabled,
  ...rest
}: DayCellProps) {
  const text = size === 'small' ? 'b5' : size === 'large' ? 'b3' : fieldText.medium;
  return (
    <button
      type="button"
      {...rest}
      // Days that cannot be picked stay focusable so arrow keys can pass over them.
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : rest.onClick}
      aria-label={label}
      aria-current={today ? 'date' : undefined}
      data-selected={selected || undefined}
      data-today={today || undefined}
      data-range={inRange || undefined}
      data-outside={outside || undefined}
      className={cx(styles.day, styles[size], styles[surface], `tsvit-text-body-${text}-regular`)}
    >
      {day}
    </button>
  );
}
