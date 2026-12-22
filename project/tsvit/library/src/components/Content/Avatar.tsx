import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { bySize, surfaceClass } from './surface';
import styles from './Content.module.css';

const text = {
  small: 'tsvit-text-label-small-medium',
  medium: 'tsvit-text-label-medium-medium',
  large: 'tsvit-text-label-large-medium',
};

export interface AvatarProps {
  /** Whose avatar this is, or what it opens. Required accessible name. */
  label: string;
  /** Without initials a person icon is shown. */
  initials?: string;
  /** Makes it a button. */
  onClick?: () => void;
  size?: Size;
  surface?: Surface;
}

export function Avatar({
  label,
  initials,
  onClick,
  size = 'medium',
  surface = 'light',
}: AvatarProps) {
  const className = cx(surfaceClass(surface), styles.avatar, bySize('avatar', size), text[size]);
  // The visible initials start the name, so voice control can find it.
  const name = initials ? `${initials}, ${label}` : label;
  const content = initials ? <span aria-hidden="true">{initials}</span> : <Icon name="user" />;
  if (onClick) {
    return (
      <button
        type="button"
        aria-label={name}
        className={cx(className, styles.focusable)}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }
  return (
    <span role="img" aria-label={name} className={className}>
      {content}
    </span>
  );
}
