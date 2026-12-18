import type { Meta, StoryObj } from '@storybook/react-vite'
import { LinkList } from './LinkList'

const meta: Meta<typeof LinkList> = {
  title: 'LinkList',
  component: LinkList,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      options: ['default', 'card', 'tight'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof LinkList>

const items = [
  {
    href: '/plugins/qa/',
    label: 'QA Plugin',
    description: 'QA sign-off capabilities',
    meta: 'QA · 3 skills',
  },
  {
    href: '/plugins/guard/',
    label: 'Guard Plugin',
    description: 'Guard hooks and lint rules',
    meta: 'QA · 5 skills',
  },
  {
    href: '/plugins/delivery/',
    label: 'Delivery Plugin',
    description: 'Delivery and release skills',
    meta: 'Delivery · 2 skills',
  },
]

export const Default: Story = {
  args: {
    items,
    variant: 'default',
  },
}

export const Card: Story = {
  args: {
    items,
    variant: 'card',
  },
}

export const Tight: Story = {
  args: {
    items,
    variant: 'tight',
  },
}
