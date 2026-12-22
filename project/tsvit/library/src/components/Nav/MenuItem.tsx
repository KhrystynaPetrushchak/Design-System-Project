import { useId, useState, type MouseEventHandler, type ReactNode } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { surfaceClass } from './NavItem';
import styles from './Nav.module.css';

export interface MenuItemProps {
  children: string;
  /** A link item. Leave out for an item that opens sub-items. */
  href?: string | undefined;
  selected?: boolean;
  size?: Size;
  surface?: Surface;
  /** Sub-items of an expandable item. */
  subItems?: ReactNode;
  defaultExpanded?: boolean;
  onClick?: MouseEventHandler;
}

export function MenuItem({
  children,
  href,
  selected = false,
  size = 'medium',
  surface = 'light',
  subItems,
  defaultExpanded = false,
  onClick,
}: MenuItemProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const id = useId();
  const className = cx(
    surfaceClass(surface),
    styles.item,
    styles[size],
    styles.side,
    styles.spread,
    `tsvit-text-label-${size}-medium`,
  );
  if (href !== undefined) {
    return (
      <a
        href={href}
        className={className}
        aria-current={selected ? 'page' : undefined}
        onClick={onClick}
      >
        {children}
        <Icon name="arrow-right" />
      </a>
    );
  }
  return (
    <>
      <button
        type="button"
        className={className}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={(event) => {
          setExpanded(!expanded);
          onClick?.(event);
        }}
      >
        {children}
        <Icon name={expanded ? 'chevron-up' : 'chevron-down'} />
      </button>
      <div id={id} className={styles.sub} hidden={!expanded}>
        {subItems}
      </div>
    </>
  );
}
