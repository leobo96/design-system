import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavList } from './NavList'

const meta: Meta<typeof NavList> = { title: 'NavList', component: NavList }
export default meta
export const Sections: StoryObj<typeof NavList> = { args: { label: 'Sections', items: [{ label: 'About', href: '#about' }, { label: 'Stack', href: '#stack', current: true }] } }
