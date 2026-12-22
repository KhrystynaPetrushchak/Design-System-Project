import { useId, useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { fieldText } from '../Field/Field';
import styles from './FileUpload.module.css';

export interface FileUploadProps {
  title?: string;
  draggingTitle?: string;
  /** Accepted types and the size limit, in words. */
  helperText?: string;
  error?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
  size?: Size;
  surface?: Surface;
}

/** Drop zone. Dragging is optional: the whole zone opens the file dialog. */
export function FileUpload({
  title = 'Drop a photo or browse',
  draggingTitle = 'Drop the photo here',
  helperText,
  error,
  accept,
  multiple,
  disabled,
  onFiles,
  size = 'medium',
  surface = 'light',
}: FileUploadProps) {
  const id = useId();
  const [dragging, setDragging] = useState(false);
  const take = (list: FileList | null) => {
    if (list?.length && !disabled) onFiles([...list].slice(0, multiple ? undefined : 1));
  };
  return (
    <label
      className={cx(
        styles.zone,
        styles[size],
        styles[surface],
        dragging && styles.dragging,
        error && styles.error,
        disabled && styles.disabled,
      )}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        take(event.dataTransfer.files);
      }}
    >
      <input
        type="file"
        className={styles.input}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        aria-labelledby={`${id}-title`}
        aria-describedby={error || helperText ? `${id}-help` : undefined}
        aria-invalid={error ? true : undefined}
        onChange={(event) => {
          take(event.target.files);
          event.target.value = '';
        }}
      />
      <Icon name="upload" />
      <span id={`${id}-title`} className={`tsvit-text-body-${fieldText[size]}-regular`}>
        {dragging ? draggingTitle : title}
      </span>
      {(error || helperText) && (
        <span id={`${id}-help`} className={cx(styles.help, 'tsvit-text-body-b5-regular')}>
          {error || helperText}
        </span>
      )}
    </label>
  );
}
