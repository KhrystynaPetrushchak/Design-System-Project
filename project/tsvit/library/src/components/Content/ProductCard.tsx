import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { Badge, type BadgeProps } from './Badge';
import { Price } from './Price';
import { bySize, surfaceClass } from './surface';
import styles from './Content.module.css';

const text = {
  small: ['tsvit-text-body-b4-medium', 'tsvit-text-body-b4-regular'],
  medium: ['tsvit-text-body-b3-medium', 'tsvit-text-body-b3-regular'],
  large: ['tsvit-text-body-b2-medium', 'tsvit-text-body-b2-regular'],
} as const;

export interface ProductCardProps {
  name: string;
  price: string;
  oldPrice?: string;
  href: string;
  /** The name already labels the card, so alt describes only what the photo adds. */
  image?: { src: string; alt?: string };
  badge?: { label: string; type?: BadgeProps['type'] };
  soldOut?: boolean;
  loading?: boolean;
  size?: Size;
  surface?: Surface;
  labels?: { soldOut?: string; loading?: string };
}

export function ProductCard({
  name,
  price,
  oldPrice,
  href,
  image,
  badge,
  soldOut = false,
  loading = false,
  size = 'medium',
  surface = 'light',
  labels,
}: ProductCardProps) {
  const [title, priceText] = text[size];
  const className = cx(surfaceClass(surface), styles.card, styles.focusable, bySize('card', size));
  if (loading) {
    return (
      <div className={className} role="status">
        <span className="tsvit-visually-hidden">{labels?.loading ?? 'Loading'}</span>
        <span aria-hidden="true" className={cx(styles.bone, styles.bonePhoto)} />
        <span aria-hidden="true" className={cx(styles.bone, styles.nameLine)} />
        <span aria-hidden="true" className={cx(styles.bone, styles.priceLine)} />
      </div>
    );
  }
  const shown = soldOut
    ? { label: labels?.soldOut ?? 'Sold out', type: 'soldout' as const }
    : badge;
  return (
    <a {...(soldOut ? { role: 'link', 'aria-disabled': true } : { href })} className={className}>
      <span className={styles.media}>
        {image ? (
          <img src={image.src} alt={image.alt ?? ''} />
        ) : (
          <Icon name="image" className={styles.placeholder} />
        )}
      </span>
      <span className={title}>{name}</span>
      <Price
        amount={price}
        {...(oldPrice !== undefined && { oldAmount: oldPrice })}
        disabled={soldOut}
        size={size}
        surface={surface}
        textClass={priceText}
      />
      {shown && (
        <span className={styles.corner}>
          <Badge type={shown.type ?? 'new'} surface={surface}>
            {shown.label}
          </Badge>
        </span>
      )}
    </a>
  );
}
