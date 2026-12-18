import type { Meta, StoryObj } from '@storybook/react-vite'
import { ThemeToggle } from './ThemeToggle'

const meta: Meta<typeof ThemeToggle> = {
  title: 'ThemeToggle',
  component: ThemeToggle,
  tags: ['autodocs'],
  argTypes: {
    theme: {
      options: ['light', 'dark'],
      control: { type: 'select' },
    },
    placement: {
      options: ['rail', 'bar'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof ThemeToggle>

export const LightRail: Story = {
  args: {
    theme: 'light',
    placement: 'rail',
  },
}

export const DarkRail: Story = {
  args: {
    theme: 'dark',
    placement: 'rail',
  },
}

export const LightBar: Story = {
  args: {
    theme: 'light',
    placement: 'bar',
  },
}

export const DarkBar: Story = {
  args: {
    theme: 'dark',
    placement: 'bar',
  },
}

export const BothPlacements: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, padding: 20 }}>
      <ThemeToggle theme="light" placement="rail" onToggleTheme={() => {}} />
      <ThemeToggle theme="dark" placement="rail" onToggleTheme={() => {}} />
      <ThemeToggle theme="light" placement="bar" onToggleTheme={() => {}} />
      <ThemeToggle theme="dark" placement="bar" onToggleTheme={() => {}} />
    </div>
  ),
}
