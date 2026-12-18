import type { Meta, StoryObj } from '@storybook/react-vite'
import { SignatureRule } from './SignatureRule'

const meta: Meta<typeof SignatureRule> = {
  title: 'SignatureRule',
  component: SignatureRule,
  tags: ['autodocs'],
  argTypes: {
    intro: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof SignatureRule>

export const Default: Story = {
  args: {
    intro: false,
  },
}

export const WithIntro: Story = {
  args: {
    intro: true,
  },
}
