import type { Meta, StoryObj } from '@storybook/react-vite'
import { Chip } from './Chip'

const meta: Meta<typeof Chip> = {
  title: 'Chip',
  component: Chip,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      options: ['default', 'guide'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof Chip>

export const Default: Story = {
  args: {
    children: 'Overview',
    variant: 'default',
  },
}

export const Guide: Story = {
  args: {
    children: 'How-to guide',
    variant: 'guide',
  },
}

export const BothVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, padding: 20 }}>
      <Chip variant="default">Overview</Chip>
      <Chip variant="guide">How-to guide</Chip>
      <Chip variant="default">Reference</Chip>
    </div>
  ),
}
