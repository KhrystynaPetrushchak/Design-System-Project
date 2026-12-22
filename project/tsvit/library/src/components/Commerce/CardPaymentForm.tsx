import { useId } from 'react';
import { Button } from '../Button';
import { cx } from '../classes';
import { NumberField } from '../NumberField';
import { PasswordField } from '../PasswordField';
import { TextField } from '../TextField';
import { submit } from './form';
import styles from './Commerce.module.css';

export interface CardPaymentFormProps {
  /** The app sends these to the payment provider. Nothing is stored here. */
  onSubmit: (values: Record<string, string>) => void;
  /** Error messages by field name. */
  errors?: { number?: string; expiry?: string; code?: string; holder?: string };
  submitLabel?: string;
  loading?: boolean;
  labels?: {
    title?: string;
    number?: string;
    expiry?: string;
    code?: string;
    holder?: string;
    showCode?: string;
  };
}

export function CardPaymentForm({
  onSubmit,
  errors,
  submitLabel = 'Pay',
  loading = false,
  labels,
}: CardPaymentFormProps) {
  const id = useId();
  const error = (name: 'number' | 'expiry' | 'code' | 'holder') => {
    const message = errors?.[name];
    return message ? { error: message } : {};
  };
  return (
    <form noValidate aria-labelledby={id} className={styles.form} onSubmit={submit(onSubmit)}>
      <h2 id={id} className={cx(styles.title, 'tsvit-text-heading-h4-semibold')}>
        {labels?.title ?? 'Payment'}
      </h2>
      <NumberField
        label={labels?.number ?? 'Card number'}
        name="number"
        autoComplete="cc-number"
        maxLength={19}
        {...error('number')}
      />
      <div className={styles.pair}>
        <TextField
          label={labels?.expiry ?? 'Expiry (MM/YY)'}
          name="expiry"
          autoComplete="cc-exp"
          maxLength={5}
          {...error('expiry')}
        />
        <PasswordField
          label={labels?.code ?? 'Security code'}
          toggleLabel={labels?.showCode ?? 'Show code'}
          name="code"
          autoComplete="cc-csc"
          inputMode="numeric"
          maxLength={4}
          {...error('code')}
        />
      </div>
      <TextField
        label={labels?.holder ?? 'Name on card'}
        name="holder"
        autoComplete="cc-name"
        {...error('holder')}
      />
      <Button type="submit" size="large" className={styles.block} loading={loading}>
        {submitLabel}
      </Button>
    </form>
  );
}
