import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { AccountPages } from './AccountPages';
import { docs } from '../stories-kit';

const meta = {
  title: 'Account/AccountPages',
  component: AccountPages,
  parameters: {
    ...docs(`Sign in, register, reset, profile and orders.

**Anatomy:** title, fields, buttons or order list.

**Use:** One page at a time, chosen by the app.

**Accessibility:** A form named by its title with autocomplete hints.

**Responsive:** At most 480 wide.

**Tokens:** form/*, panel/*. **Limits:** No authentication logic.`),
  },
  args: { page: 'signin', onSubmit: fn(), onNavigate: fn() },
} satisfies Meta<typeof AccountPages>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SignIn: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('Email'), 'test@example.test');
    await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
    await expect(args.onSubmit).toHaveBeenCalledWith({ email: 'test@example.test', password: '' });
  },
};
export const Register: Story = { args: { page: 'register' } };
export const Reset: Story = { args: { page: 'reset' } };
export const Profile: Story = { args: { page: 'profile' } };
export const Orders: Story = {
  args: {
    page: 'orders',
    orders: [
      { title: 'Order 0001', detail: '22 December · 1 000 UAH', status: 'paid', href: '#order-1' },
    ],
  },
};
export const NoOrders: Story = { args: { page: 'orders' } };
export const WithError: Story = { args: { errors: { email: 'Enter your email.' } } };
