import { Button } from '../Button';
import { cx } from '../classes';
import { BagItem, type BagItemProps } from './BagItem';
import { EmptyState } from './EmptyState';
import { Modal } from './Modal';
import styles from './Commerce.module.css';

export interface BasketDrawerProps {
  open: boolean;
  onClose: () => void;
  items: (BagItemProps & { id: string })[];
  /** Formatted by the app. */
  total: string;
  onCheckout: () => void;
  labels?: { title?: string; total?: string; checkout?: string; close?: string; shop?: string };
}

export function BasketDrawer({
  open,
  onClose,
  items,
  total,
  onCheckout,
  labels,
}: BasketDrawerProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={labels?.title ?? 'Your bag'}
      closeLabel={labels?.close ?? 'Close'}
      className={styles.drawer}
    >
      {items.length === 0 ? (
        <EmptyState
          type="bag"
          action={
            <Button variant="secondary" onClick={onClose}>
              {labels?.shop ?? 'Shop sets'}
            </Button>
          }
        />
      ) : (
        <>
          <ul className={styles.items}>
            {items.map(({ id, ...item }) => (
              <li key={id}>
                <BagItem {...item} />
              </li>
            ))}
          </ul>
          <p className={cx(styles.total, 'tsvit-text-body-b2-semibold')}>
            <span>{labels?.total ?? 'Total'}</span>
            <span>{total}</span>
          </p>
          <Button size="large" className={styles.block} onClick={onCheckout}>
            {labels?.checkout ?? 'Check out'}
          </Button>
        </>
      )}
    </Modal>
  );
}
