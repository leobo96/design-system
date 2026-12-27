import type { Meta, StoryObj } from '@storybook/react-vite'
import { BrandMark } from './BrandMark'

const meta: Meta<typeof BrandMark> = { title: 'BrandMark', component: BrandMark }
export default meta
export const Initials: StoryObj<typeof BrandMark> = { args: { mark: 'LB', href: '#home' } }
