import { useId } from 'react';
import { Button } from '../Button';
import { cx } from '../classes';
import { PasswordField } from '../PasswordField';
import { TextField } from '../TextField';
import { TextLink } from '../TextLink';
import { EmptyState } from './EmptyState';
import { submit } from './form';
import { OrderRow, type OrderRowProps } from './OrderRow';
import styles from './Commerce.module.css';

export type AccountPage = 'signin' | 'register' | 'reset' | 'profile' | 'orders';

const english = {
  signin: 'Sign in',
  register: 'Create account',
  reset: 'Reset password',
  profile: 'Profile',
  orders: 'Orders',
  name: 'Name',
  email: 'Email',
  password: 'Password',
  showPassword: 'Show password',
  forgot: 'Forgot your password?',
  sendLink: 'Send link',
  back: 'Back to sign in',
  save: 'Save',
};

export interface AccountPagesProps {
  page: AccountPage;
  onSubmit?: (values: Record<string, string>) => void;
  onNavigate?: (page: AccountPage) => void;
  errors?: { name?: string; email?: string; password?: string };
  orders?: OrderRowProps[];
  loading?: boolean;
  labels?: Partial<typeof english>;
}

export function AccountPages({
  page,
  onSubmit = () => undefined,
  onNavigate,
  errors,
  orders = [],
  loading = false,
  labels,
}: AccountPagesProps) {
  const id = useId();
  const text = { ...english, ...labels };
  const error = (name: 'name' | 'email' | 'password') => {
    const message = errors?.[name];
    return message ? { error: message } : {};
  };
  const heading = (
    <h2 id={id} className={cx(styles.title, 'tsvit-text-heading-h4-semibold')}>
      {text[page]}
    </h2>
  );
  const link = (target: AccountPage, label: string) => (
    <TextLink
      href={`#${target}`}
      onClick={(event) => {
        if (!onNavigate) return;
        event.preventDefault();
        onNavigate(target);
      }}
    >
      {label}
    </TextLink>
  );
  if (page === 'orders') {
    return (
      <section aria-labelledby={id} className={styles.form}>
        {heading}
        {orders.length === 0 ? (
          <EmptyState type="bag" title="No orders yet" text="Your orders will show here." />
        ) : (
          <ul className={styles.orders}>
            {orders.map((order) => (
              <li key={order.href}>
                <OrderRow {...order} />
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  }
  const action = {
    signin: text.signin,
    register: text.register,
    reset: text.sendLink,
    profile: text.save,
  }[page];
  return (
    <form
      key={page}
      noValidate
      aria-labelledby={id}
      className={styles.form}
      onSubmit={submit(onSubmit)}
    >
      {heading}
      {(page === 'register' || page === 'profile') && (
        <TextField label={text.name} name="name" autoComplete="name" {...error('name')} />
      )}
      <TextField
        label={text.email}
        name="email"
        type="email"
        autoComplete="email"
        {...error('email')}
      />
      {(page === 'signin' || page === 'register') && (
        <PasswordField
          label={text.password}
          toggleLabel={text.showPassword}
          name="password"
          autoComplete={page === 'register' ? 'new-password' : 'current-password'}
          {...error('password')}
        />
      )}
      {page === 'signin' && link('reset', text.forgot)}
      <Button type="submit" size="large" className={styles.block} loading={loading}>
        {action}
      </Button>
      {page === 'signin' && (
        <Button
          size="large"
          variant="secondary"
          className={styles.block}
          onClick={() => onNavigate?.('register')}
        >
          {text.register}
        </Button>
      )}
      {(page === 'register' || page === 'reset') && link('signin', text.back)}
    </form>
  );
}
