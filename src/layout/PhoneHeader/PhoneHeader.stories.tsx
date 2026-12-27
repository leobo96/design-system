import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { PhoneHeader } from './PhoneHeader'
import { BrandMark } from '../../components/BrandMark/BrandMark'

function Demo() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  return (
    <PhoneHeader
      brand={<BrandMark mark="LB" href="#home" />}
      theme={{ theme, onToggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light') }}
      search={{ label: 'Search', onClick: () => {} }}
      language={{ label: 'Language: English', current: 'en', options: [{ code: 'en', label: 'English', href: '#en' }, { code: 'it', label: 'Italiano', href: '#it' }] }}
      menu={{
        label: 'Menu',
        closeLabel: 'Close menu',
        navLabel: 'Primary',
        groups: [
          { id: 'start', title: 'Get started', items: [{ label: 'Start', href: '#start' }] },
          { id: 'ref', title: 'Reference', items: [{ label: 'Skills', href: '#skills', current: true }, { label: 'Agents', href: '#agents' }] },
        ],
        footer: <a href="#source">source</a>,
      }}
    />
  )
}

const meta: Meta<typeof Demo> = { title: 'Layout/PhoneHeader', component: Demo, parameters: { layout: 'fullscreen' } }
export default meta
export const Default: StoryObj<typeof Demo> = {}
