import type { AnchorHTMLAttributes, Ref } from 'react';
import { cx, type Size, type Surface } from '../classes';
import styles from './Nav.module.css';

export const surfaceClass = (surface: Surface) =>
  cx(styles.surface, surface === 'wine' && styles.wine);

export interface NavItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  children: string;
  href: string;
  /** Top has the indicator below, side has it on the left. */
  type?: 'top' | 'side';
  selected?: boolean;
  size?: Size;
  surface?: Surface;
  disabled?: boolean;
  ref?: Ref<HTMLAnchorElement>;
}

export function NavItem({
  children,
  href,
  type = 'top',
  selected = false,
  size = 'medium',
  surface = 'light',
  disabled = false,
  className,
  ...rest
}: NavItemProps) {
  return (
    <a
      {...rest}
      {...(disabled ? { role: 'link', 'aria-disabled': true, onClick: undefined } : { href })}
      aria-current={selected ? 'page' : undefined}
      className={cx(
        surfaceClass(surface),
        styles.item,
        styles[size],
        type === 'top' ? styles.under : cx(styles.side, styles.stretch),
        `tsvit-text-label-${size}-medium`,
        className,
      )}
    >
      {children}
    </a>
  );
}
