import type { Meta, StoryObj } from '@storybook/react-vite'
import { LinkRow } from './LinkRow'

const meta: Meta<typeof LinkRow> = {
  title: 'LinkRow',
  component: LinkRow,
  tags: ['autodocs'],
  argTypes: {
    phone: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof LinkRow>

export const Default: Story = {
  args: {
    href: '/plugins/qa/',
    label: 'QA Plugin',
    description: 'QA sign-off capabilities',
    meta: 'QA · 3 skills',
  },
}

export const WithAllFields: Story = {
  args: {
    href: '/plugins/guard/',
    label: 'Guard Plugin',
    description: 'Guard hooks and lint rules',
    meta: 'QA · 5 skills',
    titleClassName: 'font-serif text-entryTitleCompact phone:w-size-sidebar-width',
    descriptionClassName: 'text-text-secondary',
    metaClassName: 'font-mono text-13 text-text-secondary',
  },
}

export const WithoutDescription: Story = {
  args: {
    href: '/plugins/guard/',
    label: 'Guard Plugin',
    meta: 'QA · 5 skills',
  },
}

export const WithoutMeta: Story = {
  args: {
    href: '/plugins/guard/',
    label: 'Guard Plugin',
    description: 'Guard hooks and lint rules',
  },
}

export const WithoutPhone: Story = {
  args: {
    href: '/plugins/qa/',
    label: 'QA Plugin',
    description: 'QA sign-off capabilities',
    meta: 'QA · 3 skills',
    phone: false,
  },
}
