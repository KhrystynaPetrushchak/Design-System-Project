import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { fieldText } from '../Field/Field';
import { InlineButton } from '../Field/InlineButton';
import styles from './FileUpload.module.css';

export interface FileItemProps {
  name: string;
  status: 'uploading' | 'uploaded' | 'error';
  /** Status in words, for example "2.4 MB" or "not supported". */
  detail: string;
  onRemove?: () => void;
  removeLabel?: string;
  size?: Size;
  surface?: Surface;
}

export function FileItem({
  name,
  status,
  detail,
  onRemove,
  removeLabel = 'Remove',
  size = 'medium',
  surface = 'light',
}: FileItemProps) {
  return (
    <div
      className={cx(
        styles.item,
        styles[size],
        styles[surface],
        status === 'error' && styles.error,
        `tsvit-text-body-${fieldText[size]}-regular`,
      )}
    >
      <Icon name={status === 'error' ? 'alert' : 'file'} />
      <span className={styles.name} role="status">
        {name} · {detail}
      </span>
      {status === 'uploading' && <Icon name="spinner" className={styles.spinner} />}
      {status !== 'uploading' && onRemove && (
        <InlineButton icon="close" label={`${removeLabel} ${name}`} onClick={onRemove} />
      )}
    </div>
  );
}
