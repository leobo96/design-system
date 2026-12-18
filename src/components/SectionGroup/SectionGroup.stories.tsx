import type { Meta, StoryObj } from '@storybook/react-vite'
import { SectionGroup } from './SectionGroup'

const meta: Meta<typeof SectionGroup> = {
  title: 'SectionGroup',
  component: SectionGroup,
  tags: ['autodocs'],
  argTypes: {
    headingClassName: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof SectionGroup>

export const Default: Story = {
  args: {
    label: 'Group Label',
    children: <p>Group content goes here.</p>,
  },
}

export const WithHeadingClass: Story = {
  args: {
    label: 'Custom Group',
    headingClassName: 'text-text-primary',
    children: <p>Group content with custom heading style.</p>,
  },
}

export const WithWrapperClass: Story = {
  args: {
    label: 'Group with Wrapper Class',
    className: 'border-t border-border-subtle pt-24',
    headingClassName: 'text-text-primary',
    children: <p>Group content with wrapper class.</p>,
  },
}

export const MultipleChildren: Story = {
  args: {
    label: 'Multiple Children',
    className: 'mt-28 first-of-type:mt-8',
    children: (
      <>
        <p>First child content.</p>
        <p>Second child content.</p>
      </>
    ),
  },
}
