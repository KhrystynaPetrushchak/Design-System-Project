import { cx, type Size, type Surface } from '../classes';
import { Badge } from '../Content';
import styles from './Commerce.module.css';

const statuses = {
  awaiting: { type: 'sale', label: 'Awaiting payment' },
  paid: { type: 'new', label: 'Paid' },
  shipped: { type: 'neutral', label: 'Shipped' },
  delivered: { type: 'soldout', label: 'Delivered' },
} as const;

export interface OrderRowProps {
  title: string;
  /** For example date and total. */
  detail: string;
  status: keyof typeof statuses;
  href: string;
  statusLabel?: string;
  size?: Size;
  surface?: Surface;
}

export function OrderRow({
  title,
  detail,
  status,
  href,
  statusLabel,
  size = 'medium',
  surface = 'light',
}: OrderRowProps) {
  return (
    <a
      href={href}
      data-size={size}
      className={cx(styles.order, styles.focusable, surface === 'wine' && styles.orderWine)}
    >
      <span className={styles.orderText}>
        <span className="tsvit-text-body-b3-medium">{title}</span>
        <span className={cx(styles.meta, 'tsvit-text-body-b4-regular')}>{detail}</span>
      </span>
      <Badge type={statuses[status].type} surface={surface}>
        {statusLabel ?? statuses[status].label}
      </Badge>
    </a>
  );
}
