import type { Meta, StoryObj } from '@storybook/react-vite'
import { Icon } from './Icon'

const meta: Meta<typeof Icon> = {
  title: 'Icon',
  component: Icon,
  tags: ['autodocs'],
  argTypes: {
    id: {
      options: ['external'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof Icon>

export const External: Story = {
  args: {
    id: 'external',
  },
}
