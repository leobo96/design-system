import type { Preview } from '@storybook/react-vite'
import './global.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
      },
    },
    docs: {
      toolbar: {
        target: null,
        source: false,
      },
    },
  },
  tags: ['autodocs'],
}

export default preview
