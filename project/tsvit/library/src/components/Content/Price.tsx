import { cx, type Size, type Surface } from '../classes';
import { surfaceClass } from './surface';
import styles from './Content.module.css';

const text = {
  small: ['tsvit-text-body-b4-semibold', 'tsvit-text-body-b5-regular'],
  medium: ['tsvit-text-body-b2-semibold', 'tsvit-text-body-b4-regular'],
  large: ['tsvit-text-heading-h4-semibold', 'tsvit-text-body-b3-regular'],
} as const;

export interface PriceProps {
  /** Formatted by the app, currency included. */
  amount: string;
  /** Set to show a sale: the old price is struck through. */
  oldAmount?: string;
  /** The lowest of several prices. */
  from?: boolean;
  disabled?: boolean;
  size?: Size;
  surface?: Surface;
  /** Overrides the text style of the current price. */
  textClass?: string;
  labels?: { from?: string; price?: string; was?: string };
}

export function Price({
  amount,
  oldAmount,
  from = false,
  disabled = false,
  size = 'medium',
  surface = 'light',
  textClass,
  labels,
}: PriceProps) {
  const [current, old] = text[size];
  return (
    <span className={cx(surfaceClass(surface), styles.price, disabled && styles.priceDisabled)}>
      <span className={cx(textClass ?? current, oldAmount !== undefined && styles.onSale)}>
        {oldAmount !== undefined && (
          <span className="tsvit-visually-hidden">{labels?.price ?? 'Price'}: </span>
        )}
        {from && `${labels?.from ?? 'from'} `}
        {amount}
      </span>
      {oldAmount !== undefined && (
        <del className={old}>
          <span className="tsvit-visually-hidden">{labels?.was ?? 'Was'}: </span>
          {oldAmount}
        </del>
      )}
    </span>
  );
}
