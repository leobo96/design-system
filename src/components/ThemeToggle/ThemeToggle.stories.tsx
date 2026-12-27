import type { Meta, StoryObj } from '@storybook/react-vite'
import { ThemeToggle } from './ThemeToggle'

const meta: Meta<typeof ThemeToggle> = { title: 'ThemeToggle', component: ThemeToggle, args: { onToggleTheme() {} } }
export default meta
type Story = StoryObj<typeof ThemeToggle>

export const Light: Story = { args: { theme: 'light' } }
export const Dark: Story = { args: { theme: 'dark' } }
export const MenuRow: Story = { args: { theme: 'light', showWord: true } }
