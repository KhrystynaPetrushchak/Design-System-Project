import { Icon } from '../../icons/Icon';
import { cx, type Size } from '../classes';
import styles from './Commerce.module.css';

const text = {
  small: 'tsvit-text-body-b5-regular',
  medium: 'tsvit-text-body-b4-regular',
  large: 'tsvit-text-body-b3-regular',
};

export interface NoticeProps {
  children: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  /** Shows the close button. */
  onDismiss?: () => void;
  dismissLabel?: string;
  size?: Size;
}

/** Warnings and errors are announced at once, the rest politely. */
export function Notice({
  children,
  type = 'info',
  onDismiss,
  dismissLabel = 'Dismiss',
  size = 'medium',
}: NoticeProps) {
  const urgent = type === 'warning' || type === 'error';
  return (
    <div
      role={urgent ? 'alert' : 'status'}
      className={cx(
        styles.notice,
        type === 'error' ? styles.errorNotice : styles[type],
        text[size],
      )}
    >
      <Icon name={type === 'success' ? 'check' : 'alert'} />
      <span className={styles.message}>{children}</span>
      {onDismiss && (
        <button
          type="button"
          aria-label={dismissLabel}
          className={cx(styles.dismiss, styles.focusable)}
          onClick={onDismiss}
        >
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}
