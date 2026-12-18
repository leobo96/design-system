import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageFooter } from './PageFooter'

const meta: Meta<typeof PageFooter> = {
  title: 'PageFooter',
  component: PageFooter,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof PageFooter>

export const Default: Story = {
  args: {
    children: (
      <>
        <span>Last updated: 2026-12-18</span>
        <a href="https://github.com/leobo96/design-system/edit/main/" target="_blank" rel="noopener noreferrer">
          Edit page ↗
        </a>
        <span>96 Toolkit container</span>
      </>
    ),
  },
}
