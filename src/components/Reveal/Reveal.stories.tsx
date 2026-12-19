import type { Meta, StoryObj } from '@storybook/react-vite'
import { Reveal } from './Reveal'

const meta: Meta<typeof Reveal> = {
  title: 'Reveal',
  component: Reveal,
  tags: ['autodocs'],
  argTypes: {
    as: {
      options: ['div', 'span', 'h1', 'h2', 'h3', 'p'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof Reveal>

export const Default: Story = {
  args: {
    as: 'div',
    children: 'Revealed content',
  },
}

export const Heading: Story = {
  args: {
    as: 'h2',
    children: 'Revealed heading',
  },
}
