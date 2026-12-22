import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { bySize, surfaceClass } from './surface';
import styles from './Content.module.css';

const amountText = {
  small: 'tsvit-text-heading-h4-semibold',
  medium: 'tsvit-text-heading-h3-semibold',
  large: 'tsvit-text-heading-h2-semibold',
};

export interface GiftCertificateCardProps {
  amount: string;
  title?: string;
  note?: string;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  size?: Size;
  surface?: Surface;
}

/** A choice of amount: a toggle button. */
export function GiftCertificateCard({
  amount,
  title = 'Gift certificate',
  note = 'For any set',
  selected = false,
  disabled = false,
  onSelect,
  size = 'medium',
  surface = 'light',
}: GiftCertificateCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      className={cx(
        surfaceClass(surface),
        styles.card,
        styles.certificate,
        styles.focusable,
        bySize('cert', size),
      )}
      onClick={onSelect}
    >
      <span className={cx(styles.certTop, 'tsvit-text-label-small-medium')}>
        {title}
        {selected && <Icon name="check" />}
      </span>
      <span className={amountText[size]}>{amount}</span>
      <span className={cx(styles.meta, 'tsvit-text-body-b4-regular')}>{note}</span>
    </button>
  );
}
