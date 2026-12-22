import { useState } from 'react';
import { TextField, type TextFieldProps } from '../TextField/TextField';

export type NumberFieldProps = Omit<
  TextFieldProps,
  'type' | 'multiline' | 'showCounter' | 'inputMode'
>;

/** Numbers typed by hand. Only digits are kept. For bag quantities use QuantityStepper. */
export function NumberField({ onChange, value, defaultValue = '', ...props }: NumberFieldProps) {
  const [inner, setInner] = useState(defaultValue);
  return (
    <TextField
      {...props}
      type="text"
      inputMode="numeric"
      value={value ?? inner}
      onChange={(next) => {
        const digits = next.replace(/\D/g, '');
        setInner(digits);
        onChange?.(digits);
      }}
    />
  );
}
