import type { Meta, StoryObj } from '@storybook/react-vite'
import { TypeNav } from './TypeNav'

const meta: Meta<typeof TypeNav> = { title: 'TypeNav', component: TypeNav }
export default meta
export const Types: StoryObj<typeof TypeNav> = {
  args: { label: 'Jump to type', items: [{ label: 'Use cases', href: '#u', count: 61 }, { label: 'Skills', href: '#s', count: 94 }, { label: 'Rules', href: '#r', count: 27 }, { label: 'Ports', href: '#p', count: 9 }] },
}
