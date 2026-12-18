import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlock } from './CodeBlock'

const meta: Meta<typeof CodeBlock> = {
  title: 'CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
  argTypes: {
    copy: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof CodeBlock>

export const Default: Story = {
  args: {
    children: 'const message = "Hello, World!"\nconsole.log(message)',
  },
}

export const WithCopy: Story = {
  args: {
    children: 'const { designSystem } = require("@leobo96/design-system")\nconsole.log(designSystem)',
    copy: true,
  },
}
