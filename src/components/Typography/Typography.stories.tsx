import type { Meta, StoryObj } from '@storybook/react-vite'
import { Typography } from './Typography'

const meta: Meta<typeof Typography> = {
  title: 'Typography',
  component: Typography,
  tags: ['autodocs'],
  argTypes: {
    preset: {
      options: [
        // Size buckets
        'tiny', 'small', 'regular', 'medium', 'large', 'xlarge', 'huge', 'gigantic',
        // Fluid / clamped sizes
        'body', 'jobTitle', 'sectionHeading', 'name',
      ],
      control: { type: 'select' },
    },
    fontVariant: {
      options: ['serif', 'mono', 'inherit'],
      control: { type: 'select' },
    },
    italic: {
      control: { type: 'boolean' },
    },
    uppercase: {
      control: { type: 'boolean' },
    },
    light: {
      control: { type: 'boolean' },
    },
    as: {
      options: ['p', 'h1', 'h2', 'h3', 'h4', 'span', 'a', 'li', 'nav'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof Typography>

export const Tiny: Story = {
  args: { preset: 'tiny', as: 'span', children: 'Tiny (12px)' },
}

export const Small: Story = {
  args: { preset: 'small', as: 'span', children: 'Small (13px)' },
}

export const Regular: Story = {
  args: { preset: 'regular', as: 'span', children: 'Regular (14px)' },
}

export const Medium: Story = {
  args: { preset: 'medium', as: 'span', children: 'Medium (16px)' },
}

export const Large: Story = {
  args: { preset: 'large', as: 'span', children: 'Large (17px)' },
}

export const XLarge: Story = {
  args: { preset: 'xlarge', as: 'span', children: 'XLarge (20px)' },
}

export const Huge: Story = {
  args: { preset: 'huge', as: 'span', children: 'Huge (24px)' },
}

export const Gigantic: Story = {
  args: { preset: 'gigantic', as: 'span', children: 'Gigantic (28px)' },
}

export const Body: Story = {
  args: { preset: 'body', as: 'p', children: 'Body — clamped 18–19px serif' },
}

export const JobTitle: Story = {
  args: { preset: 'jobTitle', as: 'span', children: 'Job title — clamped 21–26px' },
}

export const SectionHeadingStory: Story = {
  args: { preset: 'sectionHeading', as: 'h2', children: 'Section heading — clamped 27–30px' },
}

export const Name: Story = {
  args: { preset: 'name', as: 'h1', children: 'Name — clamped 44–64px' },
}

export const AllRoles: Story = {
  render: () => (
    <div style={{ maxWidth: 600, padding: 20 }}>
      <Typography preset="sectionHeading" as="h1">Typography Roles</Typography>
      <Typography preset="body" as="p">Body — clamped serif text.</Typography>
      <Typography preset="xlarge" as="p">Intro — secondary color.</Typography>
      <Typography preset="large" as="p">Teaser — secondary color.</Typography>
      <Typography preset="huge" as="h3">Entry Title — serif heading.</Typography>
      <Typography preset="xlarge" as="h3">Entry Title Compact.</Typography>
      <Typography preset="xlarge" italic as="h3">Note Title — italic, secondary.</Typography>
      <Typography preset="regular" uppercase as="span">GROUP LABEL</Typography>
      <Typography preset="small" uppercase as="span">META LABEL</Typography>
      <Typography preset="small" as="p">Caption — serif, secondary.</Typography>
      <Typography preset="small" as="span">Control Label — mono, secondary.</Typography>
      <Typography preset="large" italic as="p">Colophon — serif, italic, secondary.</Typography>
      <Typography preset="regular" fontVariant="mono" as="span">Mono Label Utility Role</Typography>
      <Typography preset="medium" as="span">Link Label Utility Role (serif)</Typography>
    </div>
  ),
}
