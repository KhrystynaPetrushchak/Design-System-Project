import type { ReactNode } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import styles from './Commerce.module.css';

const content = {
  bag: { icon: 'bag', title: 'Your bag is empty', text: 'Sets you add will show here.' },
  search: { icon: 'search', title: 'Nothing found', text: 'Try another set name.' },
  saved: {
    icon: 'heart',
    title: 'Nothing saved yet',
    text: 'Tap the heart on a set to keep it here.',
  },
} as const;

const titleText = {
  small: 'tsvit-text-heading-h6-semibold',
  medium: 'tsvit-text-heading-h5-semibold',
  large: 'tsvit-text-heading-h4-semibold',
};

export interface EmptyStateProps {
  type?: keyof typeof content;
  title?: string;
  text?: string;
  /** Usually one secondary button. */
  action?: ReactNode;
  size?: Size;
  surface?: Surface;
}

export function EmptyState({
  type = 'bag',
  title,
  text,
  action,
  size = 'medium',
  surface = 'light',
}: EmptyStateProps) {
  return (
    <div className={cx(styles.empty, surface === 'wine' && styles.emptyWine)}>
      <Icon name={content[type].icon} />
      <h2 className={titleText[size]}>{title ?? content[type].title}</h2>
      <p className="tsvit-text-body-b4-regular">{text ?? content[type].text}</p>
      {action}
    </div>
  );
}
