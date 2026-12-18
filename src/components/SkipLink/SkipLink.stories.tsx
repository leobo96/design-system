import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkipLink } from './SkipLink'

const meta: Meta<typeof SkipLink> = {
  title: 'SkipLink',
  component: SkipLink,
  tags: ['autodocs'],
  argTypes: {
    to: { control: 'text' },
    className: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof SkipLink>

export const Default: Story = {
  args: {
    children: 'Skip to main content',
    to: 'main',
  },
}

export const CustomTarget: Story = {
  args: {
    children: 'Skip to navigation',
    to: 'nav',
  },
}

export const CustomText: Story = {
  args: {
    children: 'Jump to content',
    to: 'content',
  },
}
