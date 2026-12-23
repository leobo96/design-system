import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/components/**/*.stories.@(tsx|ts|jsx|js)', '../src/layout/Rail/*.stories.tsx'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
}

export default config
