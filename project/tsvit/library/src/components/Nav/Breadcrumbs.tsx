import { Icon } from '../../icons/Icon';
import { cx, type Surface } from '../classes';
import { surfaceClass } from './NavItem';
import styles from './Nav.module.css';

export interface BreadcrumbItemProps {
  label: string;
  /** Leave out for the current page. */
  href?: string;
}

export function BreadcrumbItem({ label, href }: BreadcrumbItemProps) {
  if (href === undefined) return <span aria-current="page">{label}</span>;
  return (
    <>
      <a href={href} className={styles.focusable}>
        {label}
      </a>
      <Icon name="chevron-right" />
    </>
  );
}

export interface BreadcrumbsProps {
  items: BreadcrumbItemProps[];
  label?: string;
  size?: 'small' | 'medium';
  surface?: Surface;
}

export function Breadcrumbs({
  items,
  label = 'Breadcrumb',
  size = 'medium',
  surface = 'light',
}: BreadcrumbsProps) {
  const text = size === 'small' ? 'tsvit-text-body-b5-regular' : 'tsvit-text-body-b4-regular';
  return (
    <nav aria-label={label} className={cx(surfaceClass(surface), styles.bar)}>
      <ol className={cx(styles.list, styles.crumbs, text)}>
        {items.map((item) => (
          <li key={item.label}>
            <BreadcrumbItem {...item} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
