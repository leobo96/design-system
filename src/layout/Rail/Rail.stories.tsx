import type { Meta, StoryObj } from '@storybook/react-vite'
import { Rail } from './Rail'
import { useRail } from './useRail'

function Demo() {
  const { railExpanded, toggleRail } = useRail()
  return (
    <Rail
      expanded={railExpanded}
      onToggle={toggleRail}
      endFocusSelector="#rail-body a:last-of-type"
      head={<a href="#home">LB</a>}
      foot={<span>Foot block</span>}
    >
      <nav aria-label="Sections">
        <a href="#about">About</a>
      </nav>
    </Rail>
  )
}

const meta: Meta<typeof Demo> = {
  title: 'Layout/Rail',
  component: Demo,
}

export default meta

/** The rail shows from 1025px wide; the toggle needs html.js. */
export const Default: StoryObj<typeof Demo> = {
  decorators: [
    (Story) => {
      document.documentElement.classList.add('js')
      return <Story />
    },
  ],
}

/** The docs column, from 1024px wide: no collapse toggle. */
export const Left: StoryObj<typeof Demo> = {
  render: () => (
    <Rail side="left" head={<a href="#home">96 Toolkit</a>}>
      <nav aria-label="Docs">
        <a href="#start">Start</a>
      </nav>
    </Rail>
  ),
}
