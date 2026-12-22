import { cx, type Size, type Surface } from '../classes';
import styles from './Content.module.css';

export const surfaceClass = (surface: Surface) =>
  cx(styles.surface, surface === 'wine' && styles.wine);

export const sizeName = { small: 'Small', medium: 'Medium', large: 'Large' } as const;
export const bySize = (prefix: string, size: Size) => styles[`${prefix}${sizeName[size]}`];
