import type { Meta, StoryObj } from '@storybook/react-vite'
import { Flag } from './Flag'

const meta: Meta<typeof Flag> = { title: 'Flag', component: Flag }
export default meta
export const Italian: StoryObj<typeof Flag> = { args: { code: 'it' } }
