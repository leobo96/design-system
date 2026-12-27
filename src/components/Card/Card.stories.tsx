import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './Card'

const meta: Meta<typeof Card> = { title: 'Card', component: Card, args: { title: 'Fix a bug', meta: 'delivery' } }
export default meta
type Story = StoryObj<typeof Card>

export const Static: Story = {}
export const Link: Story = { args: { href: '#fix', tag: 'start here', titleStyle: 'mono' } }
export const Project: Story = { args: { href: '#p', external: true, titleStyle: 'large', line: 'My working method, as agent plugins.', links: [{ label: 'Source', href: '#src', external: true }] } }
export const Flat: Story = { args: { variant: 'flat', meta: 'BSc' } }
