import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from './Sidebar'

const meta: Meta<typeof Sidebar> = {
  title: 'Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  args: {
    label: 'Sections',
    current: '/plugins/qa/',
    groups: [
      { id: 'overview', title: 'Overview', items: [{ label: 'Home', href: '/' }] },
      {
        id: 'plugins',
        title: 'Plugins',
        items: [
          { label: 'QA', href: '/plugins/qa/' },
          { label: 'Guard', href: '/plugins/guard/' },
          { label: 'qa-sign-off', href: '/skills/qa-sign-off/', mono: true },
        ],
      },
      {
        id: 'reference',
        title: 'Reference',
        items: [
          { label: 'Concepts', href: '/docs/' },
          { label: 'FAQ', href: '/faq/' },
        ],
      },
    ],
  },
}
export default meta
type Story = StoryObj<typeof Sidebar>

export const Default: Story = {}
export const NoCurrentPage: Story = { args: { current: '/nowhere/' } }
