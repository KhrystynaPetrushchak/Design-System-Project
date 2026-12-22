import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { QuantityStepper } from '../QuantityStepper';
import styles from './Commerce.module.css';

export interface BagItemProps {
  name: string;
  /** For example "Size M". */
  detail: string;
  price: string;
  image?: string;
  quantity?: number;
  max?: number;
  onQuantityChange?: (value: number) => void;
  onRemove?: () => void;
  loading?: boolean;
  disabled?: boolean;
  error?: string;
  size?: Size;
  surface?: Surface;
  labels?: { remove?: string; loading?: string; quantity?: string };
}

export function BagItem({
  name,
  detail,
  price,
  image,
  quantity,
  max,
  onQuantityChange,
  onRemove,
  loading = false,
  disabled = false,
  error,
  size = 'medium',
  surface = 'light',
  labels,
}: BagItemProps) {
  if (loading) {
    return (
      <div className={styles.bagItem} role="status">
        <span className="tsvit-visually-hidden">{labels?.loading ?? 'Loading'}</span>
        <span aria-hidden="true" className={cx(styles.photo, styles.bone)} />
        <span aria-hidden="true" className={styles.details}>
          <span className={cx(styles.bone, styles.boneName)} />
          <span className={cx(styles.bone, styles.boneSize)} />
          <span className={cx(styles.bone, styles.boneStepper)} />
        </span>
      </div>
    );
  }
  return (
    <div className={cx(styles.bagItem, disabled && styles.bagDisabled)}>
      <span className={styles.photo}>
        {image ? <img src={image} alt="" /> : <Icon name="image" />}
      </span>
      <div className={styles.details}>
        <span className="tsvit-text-body-b3-medium">{name}</span>
        <span className={cx(styles.meta, 'tsvit-text-body-b4-regular')}>{detail}</span>
        <span className="tsvit-text-body-b4-regular">{price}</span>
        <QuantityStepper
          size="small"
          surface={surface}
          disabled={disabled}
          label={`${labels?.quantity ?? 'Quantity'}, ${name}`}
          {...(quantity !== undefined && { value: quantity })}
          {...(max !== undefined && { max })}
          {...(onQuantityChange && { onChange: onQuantityChange })}
        />
        {error && (
          <span role="alert" className={cx(styles.error, 'tsvit-text-body-b4-regular')}>
            {error}
          </span>
        )}
      </div>
      <button
        type="button"
        aria-label={`${labels?.remove ?? 'Remove'} ${name}`}
        data-size={size}
        className={cx(styles.dismiss, styles.focusable)}
        onClick={onRemove}
      >
        <Icon name="close" />
      </button>
    </div>
  );
}
