import type { Meta, StoryObj } from '@storybook/react-vite'
import { Slab } from './Slab'
import { Typography } from '../../components/Typography/Typography'

const meta: Meta<typeof Slab> = { title: 'Layout/Slab', component: Slab }
export default meta
export const Default: StoryObj<typeof Slab> = {
  render: () => (
    <Slab>
      <div className="px-20 py-32">
        <Typography preset="sectionHeading" as="h2">How a request runs</Typography>
      </div>
    </Slab>
  ),
}
