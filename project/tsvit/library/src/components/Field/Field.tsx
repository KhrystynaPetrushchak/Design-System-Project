import type { ReactNode } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import styles from './Field.module.css';

export interface FieldOwnProps {
  /** Always set. Hidden visually when `hideLabel` is true. */
  label: string;
  hideLabel?: boolean;
  helperText?: string;
  /** Sets the error state. Say how to fix the problem. */
  error?: string;
  size?: Size;
  surface?: Surface;
}

export const fieldText = { small: 'b4', medium: 'b3', large: 'b2' } as const;
export const labelText = { small: 'b4', medium: 'b3', large: 'b3' } as const;

interface FieldProps extends FieldOwnProps {
  id: string;
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  multiline?: boolean | undefined;
  counter?: string | undefined;
  /** The control and its adornments. */
  children: ReactNode;
  /** A popup that belongs to the control, such as a list or a calendar. */
  popup?: ReactNode;
}

export const describedBy = (id: string, helper?: string, error?: string) =>
  error || helper ? `${id}-message` : undefined;

/** Label, box and message shared by every field. */
export function Field({
  id,
  label,
  hideLabel,
  helperText,
  error,
  size = 'medium',
  surface = 'light',
  disabled,
  readOnly,
  multiline,
  counter,
  children,
  popup,
}: FieldProps) {
  return (
    <div
      className={cx(
        styles.field,
        styles[surface],
        styles[size],
        disabled && styles.disabled,
        readOnly && styles.readonly,
        error && styles.error,
      )}
    >
      <label
        id={`${id}-label`}
        htmlFor={id}
        className={cx(
          styles.label,
          hideLabel && 'tsvit-visually-hidden',
          `tsvit-text-body-${labelText[size]}-medium`,
        )}
      >
        {label}
      </label>
      <div className={styles.anchor}>
        <div
          className={cx(
            styles.box,
            multiline && styles.multiline,
            `tsvit-text-body-${fieldText[size]}-regular`,
          )}
        >
          {children}
        </div>
        {popup}
      </div>
      {(error || helperText || counter) && (
        <div className={cx(styles.messages, 'tsvit-text-body-b5-regular')}>
          <span id={`${id}-message`} className={styles.message}>
            {error && <Icon name="alert" />}
            {error || helperText}
          </span>
          {counter && <span>{counter}</span>}
        </div>
      )}
    </div>
  );
}
