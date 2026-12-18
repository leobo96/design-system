import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumb } from './Breadcrumb'

const meta: Meta<typeof Breadcrumb> = { title: 'Breadcrumb', component: Breadcrumb, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Breadcrumb>

export const Default: Story = {
  args: {
    label: 'Breadcrumb',
    crumbs: [
      { title: 'Home', href: '/' },
      { title: 'Plugins', href: '/plugins/' },
      { title: 'QA' },
    ],
  },
}

export const SingleCrumb: Story = { args: { label: 'Breadcrumb', crumbs: [{ title: 'Home' }] } }
