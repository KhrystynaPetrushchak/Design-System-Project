import type { ReactNode } from 'react';
import { Button } from '../Button';
import { cx } from '../classes';
import { Modal } from './Modal';
import styles from './Commerce.module.css';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Set to ask for a decision; without it the dialog only informs. */
  onConfirm?: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  closeLabel?: string;
}

export function Dialog({
  open,
  onClose,
  title,
  children,
  onConfirm,
  confirmLabel = 'Remove',
  cancelLabel = 'Keep',
  closeLabel,
}: DialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      {...(closeLabel !== undefined && { closeLabel })}
      className={cx(styles.dialog, onConfirm ? styles.narrow : styles.wide)}
    >
      <div className={cx(styles.text, 'tsvit-text-body-b3-regular')}>{children}</div>
      {onConfirm && (
        <div className={styles.buttons}>
          <Button size="large" onClick={onConfirm}>
            {confirmLabel}
          </Button>
          <Button size="large" variant="secondary" onClick={onClose}>
            {cancelLabel}
          </Button>
        </div>
      )}
    </Modal>
  );
}
