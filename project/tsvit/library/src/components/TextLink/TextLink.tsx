import type { AnchorHTMLAttributes, Ref } from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cx, type Size, type Surface } from '../classes';
import styles from './TextLink.module.css';

export interface TextLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  children: string;
  href: string;
  /** Default is wine; neutral follows the body text. */
  variant?: 'default' | 'neutral';
  size?: Size;
  surface?: Surface;
  trailingIcon?: IconName;
  /** Removes the href and the underline. */
  disabled?: boolean;
  ref?: Ref<HTMLAnchorElement>;
}

export function TextLink({
  children,
  href,
  variant = 'default',
  size = 'medium',
  surface = 'light',
  trailingIcon,
  disabled = false,
  className,
  ...rest
}: TextLinkProps) {
  return (
    <a
      {...rest}
      {...(disabled ? { role: 'link', 'aria-disabled': true, onClick: undefined } : { href })}
      className={cx(
        styles.link,
        styles[variant],
        styles[surface],
        `tsvit-text-link-${size}-regular`,
        className,
      )}
    >
      {children}
      {trailingIcon && <Icon name={trailingIcon} />}
    </a>
  );
}
