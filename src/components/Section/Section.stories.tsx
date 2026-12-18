import type { Meta, StoryObj } from '@storybook/react-vite'
import { Section } from './Section'

const meta: Meta<typeof Section> = {
  title: 'Section',
  component: Section,
  tags: ['autodocs'],
  argTypes: {
    rhythm: {
      options: ['default', 'narrow', 'about', 'notes', 'letture'],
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

export const About: Story = {
  args: { id: 'about-section', heading: 'About', rhythm: 'about', children: <p>About rhythm: 64px padding.</p> },
}

export const Notes: Story = {
  args: { id: 'notes-section', heading: 'Notes', rhythm: 'notes', children: <p>Notes rhythm: 56px padding.</p> },
}

export const Letture: Story = {
  args: { id: 'letture-section', heading: 'Reading', rhythm: 'letture', children: <p>Letture rhythm: 56px top, 28px bottom.</p> },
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
