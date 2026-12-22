import type { ReactNode } from 'react';

export const Stack = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'grid', gap: 'var(--tsvit-space-component-xl)', maxWidth: '20rem' }}>
    {children}
  </div>
);

export const delivery = [
  { value: 'nova', label: 'Nova Poshta' },
  { value: 'ukr', label: 'Ukrposhta' },
  { value: 'courier', label: 'Courier', disabled: true },
  { value: 'pickup', label: 'Pickup' },
];

export const docs = (component: string) => ({ docs: { description: { component } } });
