import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Button } from '../Button';
import { cx, type Size, type Surface } from '../classes';
import styles from './Commerce.module.css';

export interface PopoverProps {
  /** Text of the button that opens it. */
  trigger: string;
  title: string;
  children: ReactNode;
  position?: 'top' | 'bottom';
  size?: Size;
  surface?: Surface;
  defaultOpen?: boolean;
}

export function Popover({
  trigger,
  title,
  children,
  position = 'bottom',
  size = 'medium',
  surface = 'light',
  defaultOpen = false,
}: PopoverProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      root.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  return (
    <span ref={root} className={styles.anchor}>
      <Button
        variant="tertiary"
        size={size}
        surface={surface}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {trigger}
      </Button>
      <div
        id={id}
        role="group"
        aria-label={title}
        hidden={!open}
        className={cx(styles.floating, styles[position])}
      >
        <div className={styles.panel}>
          <span className={cx(styles.title, 'tsvit-text-body-b3-semibold')}>{title}</span>
          <div className={cx(styles.text, 'tsvit-text-body-b4-regular')}>{children}</div>
        </div>
      </div>
    </span>
  );
}
