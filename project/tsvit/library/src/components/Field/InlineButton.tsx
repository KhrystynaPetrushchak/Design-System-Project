import type { ButtonHTMLAttributes } from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import styles from './Field.module.css';

interface InlineButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  label: string;
}

/** Icon button that sits inside a field or a row. */
export function InlineButton({ icon, label, ...rest }: InlineButtonProps) {
  return (
    <button type="button" {...rest} className={styles.inlineButton} aria-label={label}>
      <Icon name={icon} />
    </button>
  );
}
