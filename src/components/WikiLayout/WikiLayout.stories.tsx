import type { Meta, StoryObj } from '@storybook/react-vite'
import { WikiLayout } from '../../layout/WikiLayout/WikiLayout'

const meta: Meta<typeof WikiLayout> = {
  title: 'Showcase/WikiLayout',
  component: WikiLayout,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof WikiLayout>

export const Default: Story = {
  args: {
    children: (
      <div>
        <h1>Wiki Documentation</h1>
        <p>This is the wiki layout.</p>
      </div>
    ),
    pathname: '/en/skills' as const,
    basePath: () => '/en' as const,
    isLang: (v: string) => v === 'en' || v === 'it',
    t: (lang: 'en' | 'it') => ({} as Record<string, string>),
    Ast: () => <span />,
    searchEntries: () => [],
    shim: '',
    themeScript: '',
    navItems: [] as Array<[string, string]>,
    siteName: 'My Wiki' as const,
    openEvent: 'wiki:open-palette' as const,
    suggestions: [] as string[],
    sourceUrl: 'https://github.com' as const,
  },
}