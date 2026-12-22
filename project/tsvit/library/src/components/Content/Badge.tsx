import { cx, type Size, type Surface } from '../classes';
import { surfaceClass } from './surface';
import styles from './Content.module.css';

const text = {
  small: 'tsvit-text-body-b5-medium',
  medium: 'tsvit-text-label-small-medium',
  large: 'tsvit-text-label-medium-medium',
};

export interface BadgeProps {
  children: string;
  type?: 'new' | 'sale' | 'neutral' | 'soldout';
  size?: Size;
  surface?: Surface;
  className?: string | undefined;
}

export function Badge({
  children,
  type = 'new',
  size = 'medium',
  surface = 'light',
  className,
}: BadgeProps) {
  return (
    <span className={cx(surfaceClass(surface), styles.badge, styles[type], text[size], className)}>
      {children}
    </span>
  );
}
