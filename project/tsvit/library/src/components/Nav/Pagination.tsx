import { IconButton } from '../IconButton';
import { cx, type Size, type Surface } from '../classes';
import { surfaceClass } from './NavItem';
import { visiblePages } from './pages';
import styles from './Nav.module.css';

export interface PageNumberProps {
  page: number;
  selected?: boolean;
  size?: Size;
  label?: string;
  onClick?: () => void;
}

export function PageNumber({
  page,
  selected = false,
  size = 'medium',
  label = 'Page',
  onClick,
}: PageNumberProps) {
  return (
    <button
      type="button"
      aria-label={`${label} ${page}`}
      aria-current={selected ? 'page' : undefined}
      className={cx(
        styles.item,
        styles.under,
        styles.page,
        styles[size],
        `tsvit-text-label-${size}-medium`,
      )}
      onClick={onClick}
    >
      {page}
    </button>
  );
}

export interface PaginationProps {
  page: number;
  count: number;
  onChange: (page: number) => void;
  size?: Size;
  surface?: Surface;
  labels?: { pagination?: string; previous?: string; next?: string; page?: string };
}

export function Pagination({
  page,
  count,
  onChange,
  size = 'medium',
  surface = 'light',
  labels,
}: PaginationProps) {
  const arrow = { variant: 'tertiary', surface, size } as const;
  return (
    <nav
      aria-label={labels?.pagination ?? 'Pagination'}
      className={cx(surfaceClass(surface), styles.bar)}
    >
      <ul className={cx(styles.list, styles.pages)}>
        <li>
          <IconButton
            {...arrow}
            icon="chevron-left"
            label={labels?.previous ?? 'Previous page'}
            disabled={page <= 1}
            onClick={() => onChange(page - 1)}
          />
        </li>
        {visiblePages(page, count).map((n, index) => (
          <li key={n ?? `gap-${index}`}>
            {n === null ? (
              <span aria-hidden="true">…</span>
            ) : (
              <PageNumber
                page={n}
                size={size}
                selected={n === page}
                label={labels?.page ?? 'Page'}
                onClick={() => onChange(n)}
              />
            )}
          </li>
        ))}
        <li>
          <IconButton
            {...arrow}
            icon="chevron-right"
            label={labels?.next ?? 'Next page'}
            disabled={page >= count}
            onClick={() => onChange(page + 1)}
          />
        </li>
      </ul>
    </nav>
  );
}
