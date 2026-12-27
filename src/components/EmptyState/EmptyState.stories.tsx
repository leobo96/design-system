import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState } from './EmptyState'

const meta: Meta<typeof EmptyState> = { title: 'EmptyState', component: EmptyState }
export default meta
export const NothingFound: StoryObj<typeof EmptyState> = { args: { message: 'No results for "kubernetes"', actionLabel: 'Show all skills' } }
