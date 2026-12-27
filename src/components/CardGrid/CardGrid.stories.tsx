import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardGrid } from './CardGrid'
import { Card } from '../Card/Card'

const cards = ['Fix a bug', 'Build a new feature', 'Refresh a UI'].map((t) => <Card key={t} title={t} href={`#${t}`} meta="delivery" />)
const meta: Meta<typeof CardGrid> = { title: 'CardGrid', component: CardGrid, args: { children: cards } }
export default meta
type Story = StoryObj<typeof CardGrid>

export const TwoOnPhone: Story = {}
export const OneOnPhone: Story = { args: { phone: 1 } }
export const Flat: Story = { args: { variant: 'flat', columns: 2 } }
