import type { ReactNode } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, type Surface } from '../classes';
import { surfaceClass } from './surface';
import styles from './Content.module.css';

export interface HeroProps {
  title: string;
  text?: string;
  /** Buttons, primary first. */
  actions?: ReactNode;
  image?: { src: string; alt: string };
  headingLevel?: 1 | 2;
  surface?: Surface;
}

export function Hero({
  title,
  text,
  actions,
  image,
  headingLevel = 1,
  surface = 'light',
}: HeroProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <section className={cx(surfaceClass(surface), styles.hero)}>
      <div className={styles.heroText}>
        <Heading className={cx('tsvit-text-heading-h2-regular', styles.heroTitle)}>{title}</Heading>
        {text && <p className={cx(styles.heroBody, 'tsvit-text-body-b3-regular')}>{text}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      <div className={cx(styles.media, styles.heroPhoto)}>
        {image ? (
          <img src={image.src} alt={image.alt} />
        ) : (
          <Icon name="image" className={styles.placeholder} />
        )}
      </div>
    </section>
  );
}
