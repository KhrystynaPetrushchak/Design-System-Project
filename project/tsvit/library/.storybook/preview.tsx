import type { Preview } from '@storybook/react-vite';
import { useEffect } from 'react';
import '../src/styles/fonts';
import '../src/index';

export default {
  tags: ['autodocs'],
  globalTypes: {
    lang: {
      description: 'Page language: Ukrainian switches the font to Inter',
      toolbar: {
        title: 'Language',
        items: [
          { value: 'en', title: 'English' },
          { value: 'uk', title: 'Українська' },
        ],
      },
    },
  },
  initialGlobals: { lang: 'en' },
  decorators: [
    function Frame(Story, { globals, parameters }) {
      const lang = String(globals.lang);
      useEffect(() => {
        document.documentElement.lang = lang;
      }, [lang]);
      const wine = parameters.surface === 'wine';
      return (
        <div
          lang={lang}
          style={{
            padding: 'var(--tsvit-space-component-xl)',
            background: `var(--tsvit-color-bg-surface-${wine ? 'brand' : 'page'})`,
          }}
        >
          <Story />
        </div>
      );
    },
  ],
  parameters: { a11y: { test: 'error' } },
} satisfies Preview;
