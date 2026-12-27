import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton } from './IconButton'
import { Icon } from '../Icon/Icon'

const meta: Meta<typeof IconButton> = { title: 'IconButton', component: IconButton }
export default meta
export const Search: StoryObj<typeof IconButton> = { args: { label: 'Search', children: <Icon id="search" /> } }
