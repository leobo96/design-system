import type { Meta, StoryObj } from '@storybook/react-vite'
import { Typography } from './Typography/Typography'
import { Section } from '../layout/Section/Section'
import { CodeBlock } from './CodeBlock/CodeBlock'
import { SkipLink } from '../layout/SkipLink/SkipLink'
import { Chip } from './Chip/Chip'
import { ExternalLink } from './ExternalLink/ExternalLink'
import { Button } from './Button/Button'
import { Icon } from './Icon/Icon'
import { MilanTime } from './MilanTime/MilanTime'
import { SignatureRule } from './SignatureRule/SignatureRule'
import { LinkRow } from './LinkRow/LinkRow'
import { IndexSection } from './IndexSection/IndexSection'
import { SectionGroup } from '../layout/SectionGroup/SectionGroup'
import { PageFooter } from './PageFooter/PageFooter'
import { ThemeToggle } from './ThemeToggle/ThemeToggle'
import { InstallCommand } from './InstallCommand/InstallCommand'
import { FallbackNote } from './FallbackNote/FallbackNote'
import { LinkList } from './LinkList/LinkList'
import { DataList } from './DataList/DataList'

const meta: Meta<typeof Typography> = {
  title: 'Showcase/All Components',
  component: Typography,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Typography>

export const AllComponents: Story = {
  render: () => (
    <div className="mx-auto max-w-size-page-width p-40 font-serif">
      <h1 className="mb-32 text-size-3xl font-semibold tracking-tighter">
        <Typography preset="sectionHeading" as="span">Marginalia Design System — Component Library</Typography>
      </h1>
      <p className="mb-48 text-size-xl text-text-secondary">
        One theme for all; a project adds only its own extensions. Shared Tailwind v4 theme,
        DESIGN.md and React component library consumed by <em>leobo96.github.io</em> and the
        <em>96-toolkit</em> wiki.
      </p>

      {/* Typography */}
      <Section id="typography" heading="Typography">
        <Typography preset="sectionHeading" as="h2">Typography Roles</Typography>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-24 mb-32">
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="sectionHeading" as="h3">sectionHeading</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="body" as="p">body — Newsreader serif, 19px</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="xlarge" as="p">intro — secondary color</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="body" as="p">teaser — secondary color</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="sectionHeading" as="span">entryTitle</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="jobTitle" as="span">entryTitleCompact</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="jobTitle" italic as="span">noteTitle</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="regular" uppercase as="span">groupLabel</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="small" uppercase as="span">metaLabel</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="small" as="p">caption</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="small" as="span">controlLabel</Typography>
          </div>
          <div className="p-16 border border-border-subtle rounded-2">
            <Typography preset="body" italic as="p">colophon</Typography>
          </div>
        </div>
      </Section>

      {/* Layout */}
      <Section id="layout" heading="Layout & Structure">
        <span className="block mb-16">
          <Typography preset="regular" uppercase as="span">
            Section
          </Typography>
        </span>
        <Section id="showcase-section" heading="Sample Section">
          <p>This is a shared Section component with a hairline rule, padded body, and heading anchor.</p>
        </Section>
        <span className="block mt-32 mb-16">
          <Typography preset="regular" uppercase as="span">
            SectionGroup
          </Typography>
        </span>
        <SectionGroup label="Tools">
          <Typography preset="body" as="p">This is a SectionGroup with a labeled heading and children.</Typography>
        </SectionGroup>
        <span className="block mb-16">
          <Typography preset="regular" uppercase as="span">
            PageFooter
          </Typography>
        </span>
        <PageFooter>
          <span>Last updated: 2026-12-18</span>
          <a href="https://github.com/leobo96/design-system" target="_blank" rel="noopener noreferrer">
            Edit page ↗ <Icon id="external" />
          </a>
          <span>96 Toolkit container</span>
        </PageFooter>
      </Section>

      {/* Components */}
      <Section id="components" heading="UI Components">
        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            ExternalLink &amp; Icon
          </Typography>
        </span>
        <div className="flex items-center gap-4">
          <ExternalLink href="https://leobo96.github.io">
            Visit leobo96.github.io <Icon id="external" />
          </ExternalLink>
        </div>

        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            Button &amp; Chip
          </Typography>
        </span>
        <div className="flex gap-16 align-center mb-16">
          <Button>Click me</Button>
          <Chip variant="default">Overview</Chip>
          <Chip variant="guide">How-to guide</Chip>
        </div>

        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            CodeBlock &amp; SignatureRule
          </Typography>
        </span>
        <CodeBlock>const message = "Hello, World!"\nconsole.log(message)</CodeBlock>
        <SignatureRule />

        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            MilanTime
          </Typography>
        </span>
        <MilanTime place="rail" />

        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            SkipLink
          </Typography>
        </span>
        <SkipLink to="main">Skip to main content</SkipLink>

        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            InstallCommand &amp; FallbackNote
          </Typography>
        </span>
        <div className="flex gap-32 flex-wrap mb-16">
          <InstallCommand command="npm install @leobo96/design-system" />
          <FallbackNote text="not yet translated — showing English" />
        </div>

        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            ThemeToggle
          </Typography>
        </span>
        <div className="flex gap-24 mb-16">
          <ThemeToggle theme="light" placement="rail" onToggleTheme={() => {}} />
          <ThemeToggle theme="dark" placement="rail" onToggleTheme={() => {}} />
          <ThemeToggle theme="light" placement="bar" onToggleTheme={() => {}} />
          <ThemeToggle theme="dark" placement="bar" onToggleTheme={() => {}} />
        </div>
      </Section>

      {/* Lists */}
      <Section id="lists" heading="List Components">
        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            LinkList (default)
          </Typography>
        </span>
        <LinkList
          items={[
            { href: '/plugins/qa/', label: 'QA Plugin', description: 'QA sign-off capabilities', meta: 'QA · 3 skills' },
            { href: '/plugins/guard/', label: 'Guard Plugin', description: 'Guard hooks and lint rules', meta: 'QA · 5 skills' },
            { href: '/plugins/delivery/', label: 'Delivery Plugin', description: 'Delivery and release skills', meta: 'Delivery · 2 skills' },
          ]}
        />

        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            LinkList (card variant)
          </Typography>
        </span>
        <LinkList
          items={[
            { href: '/plugins/qa/', label: 'QA Plugin', description: 'QA sign-off capabilities', meta: 'QA · 3 skills' },
            { href: '/plugins/guard/', label: 'Guard Plugin', description: 'Guard hooks and lint rules', meta: 'QA · 5 skills' },
          ]}
          variant="card"
        />

        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            LinkList (tight variant)
          </Typography>
        </span>
        <LinkList
          items={[
            { href: '/plugins/qa/', label: 'QA Plugin', meta: 'QA · 3 skills' },
            { href: '/plugins/guard/', label: 'Guard Plugin', meta: 'QA · 5 skills' },
          ]}
          variant="tight"
        />

        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            DataList
          </Typography>
        </span>
        <DataList
          items={[
            { label: 'Plugin', value: 'QA · 3 skills' },
            { label: 'Owner', value: 'leobo96' },
            { label: 'Version', value: '1.0.0' },
            { label: 'License', value: 'MIT' },
          ]}
        />
      </Section>

      {/* LinkRow */}
      <Section id="linkrow" heading="LinkRow">
        <span className="block mb-32">
          <Typography preset="regular" uppercase as="span">
            Default
          </Typography>
        </span>
        <LinkRow
          href="/plugins/qa/"
          title="QA Plugin"
          description="QA sign-off capabilities"
          meta="QA · 3 skills"
        />
        <span className="block mb-24">
          <Typography preset="regular" uppercase as="span">
            Card style
          </Typography>
        </span>
        <LinkRow
          href="/plugins/guard/"
          title="Guard Plugin"
          description="Guard hooks and lint rules"
          meta="QA · 5 skills"
          titlePreset="labelMuted"
          descriptionClassName="text-text-secondary"
        />
        <span className="block mb-24">
          <Typography preset="regular" uppercase as="span">
            Without Description
          </Typography>
        </span>
        <LinkRow
          href="/plugins/guard/"
          title="Guard Plugin"
          meta="QA · 5 skills"
        />
        <span className="block mb-24">
          <Typography preset="regular" uppercase as="span">
            Without Meta
          </Typography>
        </span>
        <LinkRow
          href="/plugins/guard/"
          title="Guard Plugin"
          meta="QA · 5 skills"
        />
        <span className="block mb-24">
          <Typography preset="regular" uppercase as="span">
            Without Phone Layout
          </Typography>
        </span>
        <LinkRow
          href="/plugins/qa/"
          title="QA Plugin"
          description="QA sign-off capabilities"
          meta="QA · 3 skills"
          phone={false}
        />
      </Section>
    </div>
  ),
}