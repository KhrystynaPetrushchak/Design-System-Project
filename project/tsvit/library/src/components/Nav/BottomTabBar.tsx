import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cx, type Surface } from '../classes';
import { surfaceClass } from './NavItem';
import styles from './Nav.module.css';

export interface BottomTabItemProps {
  icon: IconName;
  label: string;
  href: string;
  selected?: boolean;
  size?: 'small' | 'medium';
}

export function BottomTabItem({
  icon,
  label,
  href,
  selected = false,
  size = 'medium',
}: BottomTabItemProps) {
  return (
    <a
      href={href}
      aria-current={selected ? 'page' : undefined}
      className={cx(
        styles.item,
        styles.under,
        styles.tab,
        size === 'small' && styles.small,
        'tsvit-text-label-small-medium',
      )}
    >
      <Icon name={icon} />
      {label}
    </a>
  );
}

export interface BottomTabBarProps {
  items: BottomTabItemProps[];
  label?: string;
  surface?: Surface;
}

/** Phone navigation, three to five destinations. */
export function BottomTabBar({ items, label = 'Sections', surface = 'light' }: BottomTabBarProps) {
  return (
    <nav aria-label={label} className={cx(surfaceClass(surface), styles.bar, styles.tabbar)}>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.href}>
            <BottomTabItem {...item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
