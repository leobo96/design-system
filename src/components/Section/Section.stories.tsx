import type { Meta, StoryObj } from '@storybook/react-vite'
import { Section } from './Section'

const meta: Meta<typeof Section> = {
  title: 'Section',
  component: Section,
  tags: ['autodocs'],
  argTypes: {
    rhythm: {
      options: ['default', 'narrow'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof Section>

export const Default: Story = {
  args: {
    id: 'default-section',
    heading: 'Default Section',
    rhythm: 'default',
    children: <p>This is the default section with 72px vertical padding.</p>,
  },
}

export const Narrow: Story = {
  args: {
    id: 'narrow-section',
    heading: 'Narrow Section',
    rhythm: 'narrow',
    children: <p>This is the narrow section with 64px vertical padding.</p>,
  },
}

export const WithChildren: Story = {
  args: {
    id: 'section-with-children',
    heading: 'Section with Rich Children',
    rhythm: 'default',
    children: (
      <>
        <p>First paragraph of content.</p>
        <p>Second paragraph of content.</p>
      </>
    ),
  },
}
