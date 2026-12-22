import {
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cx, type Size, type Surface } from '../classes';
import { surfaceClass } from './NavItem';
import styles from './Nav.module.css';

export interface TabData {
  value: string;
  label: string;
  count?: number;
  content: ReactNode;
}

export interface TabsProps {
  /** Name of the tab list. */
  label: string;
  items: TabData[];
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: Size;
  surface?: Surface;
}

export interface TabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label: string;
  count?: number;
  selected?: boolean;
  size?: Size;
}

/** One tab. Use it through Tabs, which handles the keyboard and the panels. */
export function Tab({ label, count, selected = false, size = 'medium', ...rest }: TabProps) {
  return (
    <button
      {...rest}
      type="button"
      role="tab"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      className={cx(styles.item, styles.under, styles[size], `tsvit-text-label-${size}-medium`)}
    >
      {label}
      {count !== undefined && <span className="tsvit-text-body-b5-regular">{count}</span>}
    </button>
  );
}

export function Tabs({
  label,
  items,
  defaultValue,
  onChange,
  size = 'medium',
  surface = 'light',
}: TabsProps) {
  const id = useId();
  const [value, setValue] = useState(defaultValue ?? items[0]?.value);
  const list = useRef<HTMLDivElement>(null);

  const select = (next: string) => {
    setValue(next);
    onChange?.(next);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const index = items.findIndex((item) => item.value === value);
    const last = items.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const next = items[target];
    if (!next) return;
    select(next.value);
    list.current?.querySelectorAll('button')[target]?.focus();
  };

  return (
    <div className={surfaceClass(surface)}>
      <div ref={list} role="tablist" aria-label={label} className={cx(styles.bar, styles.tablist)}>
        {items.map((item) => (
          <Tab
            key={item.value}
            id={`${id}-tab-${item.value}`}
            aria-controls={`${id}-panel-${item.value}`}
            label={item.label}
            {...(item.count !== undefined && { count: item.count })}
            selected={item.value === value}
            size={size}
            onClick={() => select(item.value)}
            onKeyDown={onKeyDown}
          />
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.value}
          id={`${id}-panel-${item.value}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${item.value}`}
          tabIndex={0}
          hidden={item.value !== value}
          className={cx(styles.panel, styles.focusable, 'tsvit-text-body-b3-regular')}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
