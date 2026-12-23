import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsPageLayout } from '../../layout/DocsPageLayout/DocsPageLayout'

const meta: Meta<typeof DocsPageLayout> = {
  title: 'Showcase/DocsPageLayout',
  component: DocsPageLayout,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof DocsPageLayout>

const translations: Record<string, string> = {
  breadcrumb: 'Breadcrumb',
  closeSections: 'Close',
  container: 'Container',
  getStarted: 'Get started',
  guides: 'Guides',
  languageLabel: 'Language',
  onThisPage: 'On this page',
  primaryNav: 'Primary nav',
  previous: 'Previous',
  next: 'Next',
  searchButton: 'Search',
  searchHint: 'type /',
  sections: 'Sections',
  skipToContent: 'Skip to content',
}

const navGroups = [
  {
    id: 'get-started',
    title: 'Get started',
    items: [
      { href: 'plugins/qa/', title: 'QA' },
      { href: 'plugins/guard/', title: 'Guard' },
    ],
  },
  {
    id: 'guides',
    title: 'Guides',
    items: [{ href: 'plugins/qa/guides/', title: 'QA guides' }],
  },
]

export const Default: Story = {
  args: {
    lang: 'en' as const,
    t: () => translations,
    basePath: () => '/en',
    prevNext: () => ({ prev: null, next: null }),
    sidebar: { groups: navGroups },
    href: 'plugins/qa/',
    crumbs: [{ title: 'Plugins', href: 'plugins/' }, { title: 'QA' }],
    type: 'Reference',
    guide: false,
    where: [['plugin', 'QA'], ['version', '1.0.0']],
    title: 'QA Plugin',
    mono: false,
    updated: '2026-12-18',
    edit: 'plugins/qa/index.md',
    editBase: 'https://github.com/leobo96/design-system/edit/main/',
    tracked: true,
    headings: [
      { id: 'installation', title: 'Installation' },
      { id: 'usage', title: 'Usage' },
    ],
    children: (
      <div>
        <h1>Documentation Page</h1>
        <p>This is the documentation page layout.</p>
      </div>
    ),
  },
}