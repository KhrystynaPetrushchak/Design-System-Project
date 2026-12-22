import { cx, type Surface } from '../classes';
import styles from './Nav.module.css';

export interface LogoProps {
  /** Logo file. Without it the name is set in text as a placeholder. */
  src?: string | undefined;
  surface?: Surface;
  className?: string | undefined;
}

export function Logo({ src, surface = 'light', className }: LogoProps) {
  return (
    <span className={cx(styles.logo, surface === 'wine' && styles.wine, className)}>
      {src ? (
        <img src={src} alt="TSVIT" />
      ) : (
        <span className="tsvit-text-heading-h3-light">TSVIT</span>
      )}
    </span>
  );
}
