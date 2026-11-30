import type { Preview } from '@storybook/react-vite'
import { withThemeByDataAttribute } from '@storybook/addon-themes'
import { mswLoader } from 'msw-storybook-addon/csf3'
import '../src/index.css'
import { mswHandlers } from './msw-handlers'

const preview: Preview = {
  // The app's dark palette is keyed off [data-theme='dark'] (src/index.css),
  // so themes are applied as a data attribute rather than a class.
  decorators: [
    withThemeByDataAttribute({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  loaders: [mswLoader()],
  async beforeEach({ msw }) {
    msw.use(...mswHandlers)
  },
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    viewport: {
      options: {
        small: { name: 'Small', styles: { width: '640px', height: '800px' } },
        large: { name: 'Large', styles: { width: '1024px', height: '1000px' } },
      },
    },

    backgrounds: {
      // Matches --bg in src/index.css for each theme.
      options: {
        light: { name: 'light', value: '#f6f8fa' },
        dark: { name: 'dark', value: '#15191e' },
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;
