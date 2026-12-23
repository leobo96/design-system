import type { Meta, StoryObj } from '@storybook/react-vite'
import { OnThisPage } from './OnThisPage'
import { Typography } from '../../components/Typography/Typography'

const headings = [
  { id: 'intro', title: 'Intro' },
  { id: 'usage', title: 'Usage' },
  { id: 'options', title: 'Options' },
]

const meta: Meta<typeof OnThisPage> = {
  title: 'OnThisPage',
  component: OnThisPage,
  tags: ['autodocs'],
  argTypes: { variant: { options: ['rail', 'dropdown'], control: { type: 'select' } } },
  args: { label: 'On this page', headings, variant: 'rail' },
  decorators: [
    (Story) => (
      <>
        <Story />
        {headings.map((h) => (
          <h2 key={h.id} id={h.id} className="mt-64">
            <Typography preset="regular" uppercase fontVariant="mono" as="span">{h.title}</Typography>
          </h2>
        ))}
      </>
    ),
  ],
}
export default meta
type Story = StoryObj<typeof OnThisPage>

export const Rail: Story = {}
export const Dropdown: Story = { args: { variant: 'dropdown' } }
export const TooFewHeadings: Story = { args: { headings: [headings[0]] } }