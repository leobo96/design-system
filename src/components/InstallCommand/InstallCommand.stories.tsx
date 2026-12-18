import type { Meta, StoryObj } from '@storybook/react-vite'
import { InstallCommand } from './InstallCommand'

const meta: Meta<typeof InstallCommand> = {
  title: 'InstallCommand',
  component: InstallCommand,
  tags: ['autodocs'],
  argTypes: {
    command: { control: 'text' },
    copiedLabel: { control: 'text' },
    copyLabel: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof InstallCommand>

export const Default: Story = {
  args: {
    command: 'npm install @leobo96/design-system',
  },
}

export const CustomLabels: Story = {
  args: {
    command: 'pip install my-package',
    copyLabel: 'Copy command',
    copiedLabel: 'Copied!',
  },
}

export const LongCommand: Story = {
  args: {
    command: 'npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch',
  },
}
