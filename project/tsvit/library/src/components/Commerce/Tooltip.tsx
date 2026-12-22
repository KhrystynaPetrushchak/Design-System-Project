import { cloneElement, useId, useState, type ReactElement } from 'react';
import { cx, type Surface } from '../classes';
import styles from './Commerce.module.css';

export interface TooltipProps {
  label: string;
  /** One focusable element. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  position?: 'top' | 'bottom' | 'left' | 'right';
  surface?: Surface;
}

/** Shows on hover and focus, stays while pointed at, and Escape hides it. */
export function Tooltip({ label, children, position = 'top', surface = 'light' }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <span
      className={styles.anchor}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
    >
      {cloneElement(children, { 'aria-describedby': id })}
      <span id={id} role="tooltip" hidden={!open} className={cx(styles.floating, styles[position])}>
        <span
          className={cx(
            styles.bubble,
            surface === 'wine' && styles.bubbleWine,
            'tsvit-text-body-b4-regular',
          )}
        >
          {label}
        </span>
      </span>
    </span>
  );
}
