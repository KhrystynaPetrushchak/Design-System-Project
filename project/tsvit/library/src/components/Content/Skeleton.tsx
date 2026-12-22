import { cx, type Size, type Surface } from '../classes';
import { bySize, surfaceClass } from './surface';
import styles from './Content.module.css';

export interface SkeletonProps {
  type?: 'text' | 'image' | 'card';
  size?: Size;
  surface?: Surface;
}

/** Decorative. The loading region around it says that it is busy. */
export function Skeleton({ type = 'text', size = 'medium', surface = 'light' }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cx(surfaceClass(surface), styles.skeleton, bySize('skeleton', size))}
    >
      {type !== 'text' && (
        <span className={cx(styles.bone, type === 'image' ? styles.boneImage : styles.boneCard)} />
      )}
      {type !== 'image' && (
        <>
          <span className={cx(styles.bone, styles.line)} />
          <span className={cx(styles.bone, styles.line)} />
          <span className={cx(styles.bone, styles.line)} />
        </>
      )}
    </span>
  );
}
