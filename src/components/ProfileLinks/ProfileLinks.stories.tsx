import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProfileLinks } from './ProfileLinks'

const meta: Meta<typeof ProfileLinks> = { title: 'ProfileLinks', component: ProfileLinks, args: { label: 'Elsewhere', links: [{ label: 'GitHub', href: 'https://github.com' }, { label: 'LinkedIn', href: 'https://linkedin.com' }] } }
export default meta
export const Row: StoryObj<typeof ProfileLinks> = {}
export const Column: StoryObj<typeof ProfileLinks> = { args: { direction: 'column' } }
