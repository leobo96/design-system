import type { Meta, StoryObj } from '@storybook/react-vite'
import { IndexSection } from './IndexSection'

const meta: Meta<typeof IndexSection> = {
  title: 'IndexSection',
  component: IndexSection,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof IndexSection>

export const Default: Story = {
  args: {
    title: 'Section title',
    id: 'section-title',
    children: (
      <ul>
        <li>First item</li>
        <li>Second item</li>
        <li>Third item</li>
      </ul>
    ),
  },
}

export const Ordered: Story = {
  args: {
    title: 'Steps',
    id: 'steps',
    children: (
      <ol>
        <li>Open the file</li>
        <li>Make the change</li>
        <li>Run the build</li>
      </ol>
    ),
  },
}
