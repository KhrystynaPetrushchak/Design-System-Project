import { useEffect, useId, useRef, useState } from 'react';
import { Calendar } from '../Calendar/Calendar';
import { formatDate, parseDate } from '../Calendar/date';
import { describedBy, Field, type FieldOwnProps } from '../Field/Field';
import styles from '../Field/Field.module.css';
import { InlineButton } from '../Field/InlineButton';

export interface DatePickerProps extends FieldOwnProps {
  value?: Date;
  defaultValue?: Date;
  /** `undefined` while the typed text is not a date. */
  onChange?: (date: Date | undefined) => void;
  min?: Date;
  max?: Date;
  locale?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  openLabel?: string;
}

/** A date typed as DD.MM.YYYY or picked from the calendar. */
export function DatePicker({
  value,
  defaultValue,
  onChange,
  min,
  max,
  locale,
  placeholder = 'DD.MM.YYYY',
  disabled,
  readOnly,
  openLabel = 'Open calendar',
  ...field
}: DatePickerProps) {
  const id = useId();
  const [date, setDate] = useState(value ?? defaultValue);
  const [text, setText] = useState(date ? formatDate(date) : '');
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const shown = value ? formatDate(value) : text;

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const close = () => {
    setOpen(false);
    root.current?.querySelector<HTMLButtonElement>('[aria-haspopup]')?.focus();
  };

  return (
    <div
      ref={root}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') close();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <Field
        {...field}
        id={id}
        disabled={disabled}
        readOnly={readOnly}
        popup={
          open && (
            <div className={styles.popupFit} role="dialog" aria-label={field.label}>
              <Calendar
                selected={value ?? date}
                min={min}
                max={max}
                locale={locale}
                focusOnOpen
                onSelect={(next) => {
                  setDate(next);
                  setText(formatDate(next));
                  onChange?.(next);
                  close();
                }}
              />
            </div>
          )
        }
      >
        <input
          id={id}
          className={styles.input}
          inputMode="numeric"
          value={shown}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={field.error ? true : undefined}
          aria-describedby={describedBy(id, field.helperText, field.error)}
          onChange={(event) => {
            setText(event.target.value);
            const next = parseDate(event.target.value);
            setDate(next);
            onChange?.(next);
          }}
        />
        <InlineButton
          icon="calendar"
          label={openLabel}
          aria-haspopup="dialog"
          aria-expanded={open}
          disabled={disabled || readOnly}
          onClick={() => setOpen(!open)}
        />
      </Field>
    </div>
  );
}
