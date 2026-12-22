import { useRef, useState, type TouchEvent } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, type Surface } from '../classes';
import { surfaceClass } from './surface';
import styles from './Content.module.css';

export interface GalleryImage {
  src?: string;
  alt: string;
}

export interface ImageGalleryProps {
  images: GalleryImage[];
  surface?: Surface;
  /** Name of one choice, followed by its number. */
  label?: string;
}

/** Thumbnails beside the photo from 1024 wide, dots and swipe below it. */
export function ImageGallery({ images, surface = 'light', label = 'Photo' }: ImageGalleryProps) {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const current = images[index];
  const onTouchEnd = (event: TouchEvent) => {
    const end = event.changedTouches[0]?.clientX;
    if (start.current === null || end === undefined) return;
    const moved = end - start.current;
    // A short drag is a tap or a scroll, not a swipe.
    if (Math.abs(moved) < 40) return;
    setIndex((value) => Math.min(images.length - 1, Math.max(0, value + (moved < 0 ? 1 : -1))));
  };
  return (
    <div className={cx(surfaceClass(surface), styles.gallery)}>
      <div
        className={cx(styles.media, styles.photo)}
        onTouchStart={(event) => (start.current = event.touches[0]?.clientX ?? null)}
        onTouchEnd={onTouchEnd}
      >
        {current?.src ? (
          <img src={current.src} alt={current.alt} />
        ) : (
          <span role="img" aria-label={current?.alt ?? label}>
            <Icon name="image" className={styles.placeholder} />
          </span>
        )}
      </div>
      <ul className={styles.thumbs}>
        {images.map((image, i) => (
          <li key={image.alt}>
            <button
              type="button"
              aria-label={`${label} ${i + 1}`}
              aria-pressed={i === index}
              className={cx(styles.thumb, styles.focusable)}
              onClick={() => setIndex(i)}
            >
              <span className={styles.dot} />
              <span className={styles.thumbImage}>
                {image.src ? (
                  <img src={image.src} alt="" />
                ) : (
                  <Icon name="image" className={styles.placeholder} />
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
