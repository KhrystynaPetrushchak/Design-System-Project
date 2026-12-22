import type { ButtonHTMLAttributes, Ref } from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cx, type Size, type Surface, type Variant } from '../classes';
import styles from './Button.module.css';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Button text. Start with a verb. */
  children: string;
  /** Primary once per view, secondary for the alternative, tertiary for low emphasis. */
  variant?: Variant;
  /** 40, 48 or 56 high. Small still has a 44px hit area. */
  size?: Size;
  /** Use `wine` on wine-red sections. */
  surface?: Surface;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  /** Shows a spinner, keeps the label and ignores clicks. */
  loading?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

export function Button({
  children,
  variant = 'primary',
  size = 'medium',
  surface = 'light',
  leadingIcon,
  trailingIcon,
  loading = false,
  disabled,
  type = 'button',
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        styles.button,
        styles[variant],
        styles[size],
        styles[surface],
        `tsvit-text-label-${size}-medium`,
        className,
      )}
    >
      {loading ? (
        <Icon name="spinner" className={styles.spinner} />
      ) : (
        leadingIcon && <Icon name={leadingIcon} />
      )}
      {children}
      {trailingIcon && <Icon name={trailingIcon} />}
    </button>
  );
}
