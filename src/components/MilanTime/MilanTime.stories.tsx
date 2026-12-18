import type { Meta, StoryObj } from '@storybook/react-vite'
import { MilanTime } from './MilanTime'

const meta: Meta<typeof MilanTime> = {
  title: 'MilanTime',
  component: MilanTime,
  tags: ['autodocs'],
  argTypes: {
    place: {
      options: ['rail', 'footer'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof MilanTime>

export const Rail: Story = {
  args: {
    place: 'rail',
  },
}

export const Footer: Story = {
  args: {
    place: 'footer',
  },
}
