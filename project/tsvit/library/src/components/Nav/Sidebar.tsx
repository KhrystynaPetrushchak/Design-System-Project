import { useId } from 'react';
import { cx, type Surface } from '../classes';
import type { NavLink } from './Header';
import { NavItem, surfaceClass } from './NavItem';
import styles from './Nav.module.css';

export interface SidebarProps {
  title: string;
  links: NavLink[];
  surface?: Surface;
}

export function Sidebar({ title, links, surface = 'light' }: SidebarProps) {
  const id = useId();
  return (
    <nav aria-labelledby={id} className={cx(surfaceClass(surface), styles.bar, styles.sidebar)}>
      <h2 id={id} className={cx(styles.title, 'tsvit-text-label-medium-semibold')}>
        {title}
      </h2>
      <ul className={cx(styles.list, styles.column)}>
        {links.map((link) => (
          <li key={link.href}>
            <NavItem
              type="side"
              href={link.href}
              selected={link.selected ?? false}
              surface={surface}
            >
              {link.label}
            </NavItem>
          </li>
        ))}
      </ul>
    </nav>
  );
}
