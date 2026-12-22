import type { FormEvent } from 'react';

/** Hands the named fields to the app and stops the page from reloading. */
export const submit =
  (handler: (values: Record<string, string>) => void) => (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entries = [...new FormData(event.currentTarget)];
    handler(Object.fromEntries(entries.map(([key, value]) => [key, String(value)])));
  };
