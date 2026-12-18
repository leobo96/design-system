import type { Meta, StoryObj } from '@storybook/react-vite'
import { ExternalLink } from './ExternalLink'

const meta: Meta<typeof ExternalLink> = {
  title: 'ExternalLink',
  component: ExternalLink,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ExternalLink>

export const Default: Story = {
  args: {
    children: 'Visit leobo96.github.io',
    href: 'https://leobo96.github.io',
  },
}

export const WithRel: Story = {
  args: {
    children: 'GitHub Profile',
    href: 'https://github.com/leobo96',
    rel: 'noopener noreferrer',
  },
}
