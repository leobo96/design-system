import type { Meta, StoryObj } from '@storybook/react-vite'
import { PrevNext } from './PrevNext'

const meta: Meta<typeof PrevNext> = {
  title: 'PrevNext',
  component: PrevNext,
  tags: ['autodocs'],
  args: { label: 'Previous / Next', previousText: 'Previous', nextText: 'Next' },
}
export default meta
type Story = StoryObj<typeof PrevNext>

const prev = { label: 'Get started', href: '/get-started/' }
const next = { label: 'qa-sign-off', href: '/skills/qa-sign-off/', mono: true }

export const Both: Story = { args: { prev, next } }
export const FirstPage: Story = { args: { prev: null, next } }
export const LastPage: Story = { args: { prev, next: null } }
