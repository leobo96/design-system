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
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 40, fontFamily: 'Newsreader, serif' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 32 }}>
        Marginalia Design System — Component Library
      </h1>
      <p style={{ fontSize: '1.1rem', color: '#52463F', marginBottom: 48 }}>
        One theme for all; a project adds only its own extensions. Shared Tailwind v4 theme,
        DESIGN.md and React component library consumed by <em>leobo96.github.io</em> and the
        <em>96-toolkit</em> wiki.
      </p>

      {/* Typography */}
      <Section id="typography" heading="Typography">
        <Typography preset="sectionHeading" as="h2">Typography Roles</Typography>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24, marginBottom: 32 }}>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="sectionHeading" as="h3">sectionHeading</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="body" as="p">body — Newsreader serif, 19px</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="intro" as="p">intro — secondary color</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="teaser" as="p">teaser — secondary color</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="entryTitle" as="span">entryTitle</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="entryTitleCompact" as="span">entryTitleCompact</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="noteTitle" as="span">noteTitle</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="groupLabel" as="span">groupLabel</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="metaLabel" as="span">metaLabel</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="caption" as="p">caption</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="controlLabel" as="span">controlLabel</Typography>
          </div>
          <div style={{ padding: 16, border: '1px solid #D5CEC3', borderRadius: 2 }}>
            <Typography preset="colophon" as="p">colophon</Typography>
          </div>
        </div>
      </Section>

      {/* Layout */}
      <Section id="layout" heading="Layout & Structure">
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginBottom: 16 }}>
          Section
        </Typography>
        <Section id="showcase-section" heading="Sample Section">
          <p>This is a shared Section component with a hairline rule, padded body, and heading anchor.</p>
        </Section>
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          SectionGroup
        </Typography>
        <SectionGroup label="Tools">
          <Typography preset="body" as="p">This is a SectionGroup with a labeled heading and children.</Typography>
        </SectionGroup>
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          PageFooter
        </Typography>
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
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginBottom: 16 }}>
          ExternalLink &amp; Icon
        </Typography>
        <div className="flex items-center gap-4">
          <ExternalLink href="https://leobo96.github.io">
            Visit leobo96.github.io <Icon id="external" />
          </ExternalLink>
        </div>

        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          Button &amp; Chip
        </Typography>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
          <Button>Click me</Button>
          <Chip variant="default">Overview</Chip>
          <Chip variant="guide">How-to guide</Chip>
        </div>

        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          CodeBlock &amp; SignatureRule
        </Typography>
        <CodeBlock>const message = "Hello, World!"\nconsole.log(message)</CodeBlock>
        <SignatureRule />

        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          MilanTime
        </Typography>
        <MilanTime place="rail" />

        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          SkipLink
        </Typography>
        <SkipLink to="main">Skip to main content</SkipLink>

        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          InstallCommand &amp; FallbackNote
        </Typography>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginBottom: 16 }}>
          <InstallCommand command="npm install @leobo96/design-system" />
          <FallbackNote text="not yet translated — showing English" />
        </div>

        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          ThemeToggle
        </Typography>
        <div style={{ display: 'flex', gap: 24, marginBottom: 16 }}>
          <ThemeToggle theme="light" placement="rail" onToggleTheme={() => {}} />
          <ThemeToggle theme="dark" placement="rail" onToggleTheme={() => {}} />
          <ThemeToggle theme="light" placement="bar" onToggleTheme={() => {}} />
          <ThemeToggle theme="dark" placement="bar" onToggleTheme={() => {}} />
        </div>
      </Section>

      {/* Lists */}
      <Section id="lists" heading="List Components">
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginBottom: 16 }}>
          LinkList (default)
        </Typography>
        <LinkList
          items={[
            { href: '/plugins/qa/', label: 'QA Plugin', description: 'QA sign-off capabilities', meta: 'QA · 3 skills' },
            { href: '/plugins/guard/', label: 'Guard Plugin', description: 'Guard hooks and lint rules', meta: 'QA · 5 skills' },
            { href: '/plugins/delivery/', label: 'Delivery Plugin', description: 'Delivery and release skills', meta: 'Delivery · 2 skills' },
          ]}
        />

        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          LinkList (card variant)
        </Typography>
        <LinkList
          items={[
            { href: '/plugins/qa/', label: 'QA Plugin', description: 'QA sign-off capabilities', meta: 'QA · 3 skills' },
            { href: '/plugins/guard/', label: 'Guard Plugin', description: 'Guard hooks and lint rules', meta: 'QA · 5 skills' },
          ]}
          variant="card"
        />

        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          LinkList (tight variant)
        </Typography>
        <LinkList
          items={[
            { href: '/plugins/qa/', label: 'QA Plugin', meta: 'QA · 3 skills' },
            { href: '/plugins/guard/', label: 'Guard Plugin', meta: 'QA · 5 skills' },
          ]}
          variant="tight"
        />

        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 32, marginBottom: 16 }}>
          DataList
        </Typography>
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
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginBottom: 16 }}>
          Default
        </Typography>
        <LinkRow
          href="/plugins/qa/"
          title="QA Plugin"
          description="QA sign-off capabilities"
          meta="QA · 3 skills"
        />
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 24, marginBottom: 8 }}>
          Card style
        </Typography>
        <LinkRow
          href="/plugins/guard/"
          title="Guard Plugin"
          description="Guard hooks and lint rules"
          meta="QA · 5 skills"
          titleClassName="font-serif text-entryTitleCompact phone:w-sidebar"
          descriptionClassName="text-text-secondary"
          metaClassName="font-mono text-13 text-text-secondary"
        />
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 24, marginBottom: 8 }}>
          Without Description
        </Typography>
        <LinkRow
          href="/plugins/guard/"
          title="Guard Plugin"
          meta="QA · 5 skills"
        />
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 24, marginBottom: 8 }}>
          Without Meta
        </Typography>
        <LinkRow
          href="/plugins/guard/"
          title="Guard Plugin"
          description="Guard hooks and lint rules"
        />
        <Typography preset="groupLabel" as="span" style={{ display: 'block', marginTop: 24, marginBottom: 8 }}>
          Without Phone Layout
        </Typography>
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
