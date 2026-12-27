import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { FilterField } from './FilterField'

function Demo() {
  const [value, setValue] = useState('kubernetes')
  return <FilterField label="Filter skills" clearLabel="Clear" value={value} onChange={setValue} />
}
const meta: Meta<typeof Demo> = { title: 'FilterField', component: Demo }
export default meta
export const Filled: StoryObj<typeof Demo> = {}
