import { useEffect, useId, useRef, type ReactNode } from 'react';
import { IconButton } from '../IconButton';
import { cx } from '../classes';
import styles from './Commerce.module.css';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel?: string;
  className?: string | undefined;
  children: ReactNode;
}

/** Native modal dialog: focus stays inside, Escape closes, focus returns to the opener. */
export function Modal({
  open,
  onClose,
  title,
  closeLabel = 'Close',
  className,
  children,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      className={cx(styles.modal, className)}
      onClose={onClose}
    >
      <div className={styles.titleRow}>
        <h2 id={id} className={cx(styles.title, 'tsvit-text-heading-h4-semibold')}>
          {title}
        </h2>
        <IconButton icon="close" label={closeLabel} variant="tertiary" onClick={onClose} />
      </div>
      {children}
    </dialog>
  );
}
