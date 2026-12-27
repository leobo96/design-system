import type { Meta, StoryObj } from '@storybook/react-vite'
import { LanguageSwitch } from './LanguageSwitch'

const meta: Meta<typeof LanguageSwitch> = { title: 'LanguageSwitch', component: LanguageSwitch }
export default meta
export const English: StoryObj<typeof LanguageSwitch> = {
  args: { label: 'Language: English', current: 'en', options: [{ code: 'en', label: 'English', href: '#en' }, { code: 'it', label: 'Italiano', href: '#it' }] },
}
