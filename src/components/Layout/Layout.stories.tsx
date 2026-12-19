import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout } from './Layout'

const meta: Meta<typeof Layout> = {
  title: 'Layout',
  component: Layout,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Layout>

export const Default: Story = {
  args: {
    lang: 'en',
    children: 'Page content',
  },
}

export const WithLang: Story = {
  args: {
    lang: 'it',
    children: 'Contenuto pagina',
  },
}
