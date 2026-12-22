import { useEffect, useId, useRef, type InputHTMLAttributes } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { fieldText } from '../Field/Field';
import styles from './Choice.module.css';

export interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label: string;
  hideLabel?: boolean;
  size?: Size;
  surface?: Surface;
  error?: boolean;
}

export interface CheckboxProps extends ChoiceProps {
  indeterminate?: boolean;
}

function Choice({
  kind,
  label,
  hideLabel,
  size = 'medium',
  surface = 'light',
  error,
  indeterminate,
  className,
  ...rest
}: CheckboxProps & { kind: 'checkbox' | 'radio' | 'switch' }) {
  const ref = useRef<HTMLInputElement>(null);
  const id = useId();
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = !!indeterminate;
  }, [indeterminate, rest.checked]);
  return (
    <label
      className={cx(
        styles.choice,
        styles[size],
        styles[surface],
        error && styles.error,
        `tsvit-text-body-${fieldText[size]}-regular`,
        className,
      )}
    >
      <span className={styles.control}>
        <input
          {...rest}
          ref={ref}
          type={kind === 'radio' ? 'radio' : 'checkbox'}
          role={kind === 'switch' ? 'switch' : undefined}
          aria-invalid={error || undefined}
          aria-labelledby={id}
          className={cx(styles.input, styles[kind])}
        />
        {kind === 'checkbox' && (
          <span className={styles.mark} aria-hidden="true">
            <Icon name={indeterminate ? 'minus' : 'check'} />
          </span>
        )}
      </span>
      <span id={id} className={hideLabel ? 'tsvit-visually-hidden' : undefined}>
        {label}
      </span>
    </label>
  );
}

export const Checkbox = (props: CheckboxProps) => <Choice {...props} kind="checkbox" />;
export const Radio = (props: ChoiceProps) => <Choice {...props} kind="radio" />;
export const Switch = (props: ChoiceProps) => <Choice {...props} kind="switch" />;
