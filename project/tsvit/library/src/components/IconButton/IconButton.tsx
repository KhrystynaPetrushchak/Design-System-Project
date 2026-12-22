import type { ButtonHTMLAttributes, Ref } from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cx, type Size, type Surface, type Variant } from '../classes';
import styles from './IconButton.module.css';

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-label' | 'aria-pressed'
> {
  icon: IconName;
  /** Required accessible name, in the page language. */
  label: string;
  variant?: Variant;
  size?: Size;
  surface?: Surface;
  /** Set only for toggles such as save. */
  pressed?: boolean;
  loading?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

export function IconButton({
  icon,
  label,
  variant = 'primary',
  size = 'medium',
  surface = 'light',
  pressed,
  loading = false,
  disabled,
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled || loading}
      aria-label={label}
      aria-pressed={pressed}
      aria-busy={loading || undefined}
      className={cx(styles.button, styles[variant], styles[size], styles[surface], className)}
    >
      <Icon name={loading ? 'spinner' : icon} className={loading ? styles.spinner : undefined} />
    </button>
  );
}
