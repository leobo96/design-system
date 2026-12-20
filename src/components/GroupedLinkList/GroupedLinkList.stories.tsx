import type { Meta, StoryObj } from '@storybook/react-vite'
import { GroupedLinkList } from './GroupedLinkList'

const meta: Meta<typeof GroupedLinkList> = {
  title: 'GroupedLinkList',
  component: GroupedLinkList,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'card', 'tight'] },
  },
}

export default meta
type Story = StoryObj<typeof GroupedLinkList>

export const Flat: Story = {
  args: {
    items: [
      { href: '/plugins/qa/', label: 'QA Plugin', description: 'QA sign-off capabilities', meta: 'QA · 3 skills' },
      { href: '/plugins/guard/', label: 'Guard Plugin', description: 'Guard hooks and lint rules', meta: 'QA · 5 skills' },
    ],
  },
}

export const Grouped: Story = {
  args: {
    groups: [
      {
        id: 'product',
        title: 'Product projects',
        items: [
          { href: '/projects/plannix/', label: 'Plannix', meta: 'fintech' },
        ],
      },
      {
        id: 'ai',
        title: 'AI projects',
        items: [
          { href: '/plugins/96-toolkit/', label: '96 Toolkit', meta: 'agent plugins' },
        ],
      },
    ],
  },
}

export const WithOverrides: Story = {
  args: {
    items: [
      {
        href: '/plugins/guard/',
        label: 'Guard Plugin',
        titleClassName: 'font-serif text-entryTitleCompact phone:w-size-sidebar-width',
        descriptionClassName: 'text-text-secondary',
        metaClassName: 'font-mono text-13 text-text-secondary',
      },
    ],
  },
}
