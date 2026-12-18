import type { Meta, StoryObj } from '@storybook/react-vite'
import { DataList } from './DataList'

const meta: Meta<typeof DataList> = {
  title: 'DataList',
  component: DataList,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      options: ['default', 'compact'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof DataList>

const items = [
  { label: 'Plugin', value: 'QA · 3 skills' },
  { label: 'Owner', value: 'leobo96' },
  { label: 'Version', value: '1.0.0' },
  { label: 'License', value: 'MIT' },
]

export const Default: Story = {
  args: {
    items,
    variant: 'default',
  },
}

export const Compact: Story = {
  args: {
    items,
    variant: 'compact',
  },
}
