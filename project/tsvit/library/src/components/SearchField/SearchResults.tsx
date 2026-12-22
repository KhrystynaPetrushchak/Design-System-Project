import { Icon } from '../../icons/Icon';
import { cx } from '../classes';
import { DropdownList, type Option } from '../Listbox/Listbox';
import styles from '../Listbox/Listbox.module.css';

export interface SearchResultsProps {
  id: string;
  items: Option[];
  onSelect: (value: string) => void;
  activeIndex?: number;
  loading?: boolean;
  loadingText?: string;
  emptyText?: string;
  label?: string;
}

/** Matches under the search field, with loading and empty states. */
export function SearchResults({
  loading = false,
  loadingText = 'Searching',
  emptyText = 'No sets found. Try another name.',
  label = 'Search results',
  items,
  ...list
}: SearchResultsProps) {
  const message = loading ? loadingText : items.length === 0 ? emptyText : null;
  return (
    <>
      {/* The list stays in the page so the input can always point to it. */}
      <div hidden={message !== null}>
        <DropdownList {...list} items={items} selected={[]} label={label} />
      </div>
      <div
        role="status"
        className={
          message ? cx(styles.panel, styles.message, 'tsvit-text-body-b3-regular') : undefined
        }
      >
        {message && (
          <>
            <Icon name={loading ? 'spinner' : 'search'} />
            {message}
          </>
        )}
      </div>
    </>
  );
}
