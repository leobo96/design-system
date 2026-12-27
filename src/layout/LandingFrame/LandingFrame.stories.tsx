import type { Meta, StoryObj } from '@storybook/react-vite'
import { Slab } from '../Slab/Slab'
import { Card } from '../../components/Card/Card'
import { CardGrid } from '../../components/CardGrid/CardGrid'
import { InstallCommand } from '../../components/InstallCommand/InstallCommand'
import { Typography } from '../../components/Typography/Typography'
import { LandingFrame } from './LandingFrame'
import { Rail } from '../Rail/Rail'
import { useRail } from '../Rail/useRail'
import { BrandMark } from '../../components/BrandMark/BrandMark'
import { NavList } from '../../components/NavList/NavList'
import { ProfileLinks } from '../../components/ProfileLinks/ProfileLinks'
import { LanguageSwitch } from '../../components/LanguageSwitch/LanguageSwitch'
import { ThemeToggle } from '../../components/ThemeToggle/ThemeToggle'

const dot = <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" /></svg>

function Demo() {
  const { railExpanded, toggleRail } = useRail()
  return (
    <LandingFrame
      rail={
        <Rail
          expanded={railExpanded}
          onToggle={toggleRail}
          head={<BrandMark mark="LB" href="#home" />}
          foot={
            <div className="flex flex-col items-start gap-8 rail-collapsed:items-center">
              <ProfileLinks label="Elsewhere" direction="column" links={[{ label: 'GitHub', href: 'https://github.com', icon: dot }]} />
              <LanguageSwitch label="Language: English" current="en" options={[{ code: 'en', label: 'English', href: '#en' }, { code: 'it', label: 'Italiano', href: '#it' }]} />
              <ThemeToggle theme="light" onToggleTheme={() => {}} />
            </div>
          }
        >
          <NavList label="Sections" items={[{ label: 'Projects', href: '#projects', current: true }, { label: 'Stack', href: '#stack' }]} />
        </Rail>
      }
    >
      <div className="flex flex-col gap-32 py-32">
        <Typography preset="sectionHeading" as="h2">Projects</Typography>
        <CardGrid phone={1}>
          <Card title="Plannix" href="#a" external titleStyle="large" line="Fintech." />
          <Card title="96 Toolkit" href="#b" titleStyle="large" line="Agent plugins." links={[{ label: 'Source', href: '#src' }]} />
          <Card title="Cinema Milano oggi" href="#c" titleStyle="large" line="Showtimes." />
        </CardGrid>
        <Slab>
          <div className="flex flex-col gap-16 px-20 py-32">
            <Typography preset="sectionHeading" as="h2">96 Toolkit</Typography>
            <Typography preset="body" tone="secondary">The inverse of the page.</Typography>
            <InstallCommand command="claude plugin marketplace add leobo96/96-toolkit" />
          </div>
        </Slab>
      </div>
    </LandingFrame>
  )
}

const meta: Meta<typeof Demo> = {
  title: 'Layout/LandingFrame',
  component: Demo,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => { document.documentElement.classList.add('js'); return <Story /> }],
}
export default meta
export const Default: StoryObj<typeof Demo> = {}
