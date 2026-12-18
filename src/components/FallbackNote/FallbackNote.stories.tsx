import type { Meta, StoryObj } from '@storybook/react-vite'
import { FallbackNote } from './FallbackNote'

const meta: Meta<typeof FallbackNote> = {
  title: 'FallbackNote',
  component: FallbackNote,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof FallbackNote>

export const Default: Story = {
  args: {
    text: 'not yet translated — showing English',
  },
}

export const CustomText: Story = {
  args: {
    text: 'This page is available in Italian only',
  },
}
