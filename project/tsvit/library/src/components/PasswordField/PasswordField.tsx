import { useState } from 'react';
import { InlineButton } from '../Field/InlineButton';
import { TextField, type TextFieldProps } from '../TextField/TextField';

export interface PasswordFieldProps extends Omit<
  TextFieldProps,
  'type' | 'multiline' | 'trailing' | 'trailingIcon' | 'showCounter'
> {
  /** Accessible name of the button, in the page language. */
  toggleLabel?: string;
}

export function PasswordField({
  toggleLabel = 'Show password',
  autoComplete = 'current-password',
  ...props
}: PasswordFieldProps) {
  const [shown, setShown] = useState(false);
  return (
    <TextField
      {...props}
      type={shown ? 'text' : 'password'}
      autoComplete={autoComplete}
      trailing={
        <InlineButton
          icon={shown ? 'eye-off' : 'eye'}
          label={toggleLabel}
          aria-pressed={shown}
          disabled={props.disabled}
          onClick={() => setShown(!shown)}
        />
      }
    />
  );
}
