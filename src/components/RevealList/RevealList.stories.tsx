import type { Meta, StoryObj } from '@storybook/react-vite'
import { RevealList } from './RevealList'

const meta: Meta<typeof RevealList> = {
  title: 'RevealList',
  component: RevealList,
  tags: ['autodocs'],
  argTypes: {
    as: {
      options: ['ul', 'ol'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof RevealList>

export const Default: Story = {
  args: {
    as: 'ul',
    children: (
      <>
        <RevealList.Item>First item</RevealList.Item>
        <RevealList.Item>Second item</RevealList.Item>
        <RevealList.Item>Third item</RevealList.Item>
      </>
    ),
  },
}

export const Ordered: Story = {
  args: {
    as: 'ol',
    children: (
      <>
        <RevealList.Item variant="entry">Entry one</RevealList.Item>
        <RevealList.Item variant="entry" linked>
          Entry two
        </RevealList.Item>
        <RevealList.Item variant="book">Book row</RevealList.Item>
      </>
    ),
  },
}

export const Compact: Story = {
  args: {
    as: 'ul',
    children: (
      <>
        <RevealList.Item compact>Compact one</RevealList.Item>
        <RevealList.Item compact>Compact two</RevealList.Item>
        <RevealList.Item compact>Compact three</RevealList.Item>
      </>
    ),
  },
}
