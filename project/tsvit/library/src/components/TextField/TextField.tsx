import {
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type TextareaHTMLAttributes,
} from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { describedBy, Field, type FieldOwnProps } from '../Field/Field';
import styles from '../Field/Field.module.css';

type Native = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'value' | 'defaultValue' | 'onChange'
>;

export interface TextFieldProps extends FieldOwnProps, Native {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Renders a text area. */
  multiline?: boolean;
  /** Shows a character counter; needs `maxLength`. */
  showCounter?: boolean;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  /** Interactive content after the input, such as a show password button. */
  trailing?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

export function TextField({
  label,
  hideLabel,
  helperText,
  error,
  size,
  surface,
  value,
  defaultValue = '',
  onChange,
  multiline = false,
  showCounter = false,
  leadingIcon,
  trailingIcon,
  trailing,
  id: idProp,
  ref,
  ...rest
}: TextFieldProps) {
  const generated = useId();
  const id = idProp ?? generated;
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const change = (next: string) => {
    setInner(next);
    onChange?.(next);
  };
  const shared = {
    id,
    value: current,
    className: styles.input,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy(id, helperText, error),
  };
  return (
    <Field
      {...{ id, label, hideLabel, helperText, error, size, surface, multiline }}
      disabled={rest.disabled}
      readOnly={rest.readOnly}
      counter={showCounter && rest.maxLength ? `${current.length} / ${rest.maxLength}` : undefined}
    >
      {leadingIcon && <Icon name={leadingIcon} />}
      {multiline ? (
        <textarea
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          {...shared}
          onChange={(event) => change(event.target.value)}
        />
      ) : (
        <input {...rest} {...shared} ref={ref} onChange={(event) => change(event.target.value)} />
      )}
      {trailing}
      {trailingIcon && <Icon name={trailingIcon} />}
    </Field>
  );
}
