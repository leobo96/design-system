import type { Meta, StoryObj } from '@storybook/react-vite'
import { Typography } from './Typography'

const meta: Meta<typeof Typography> = {
  title: 'Typography',
  component: Typography,
  tags: ['autodocs'],
  argTypes: {
    preset: {
      options: [
        // Shared semantic roles
        'sectionHeading', 'body', 'intro', 'teaser', 'entryTitle',
        'entryTitleCompact', 'noteTitle', 'groupLabel', 'metaLabel',
        'caption', 'controlLabel', 'colophon',
        // Site-specific roles
        'name', 'jobTitle', 'jobTitleSegment', 'heroLine', 'stackName',
        'inlineLink', 'inventoryTitle', 'inventoryTool', 'bookTitle',
        'bookMeta', 'extIcon', 'extIconEntry', 'navItem', 'elsewhereLink',
        'railHeading', 'clockLabel', 'clockTime', 'signatureMark',
        'signatureNote', 'railMark', 'railNote',
        // Block roles
        'flow', 'secondaryFlow', 'sectionHeadingBlock',
        'signatureNoteBlock', 'jobTitleBlock', 'heroLineBlock',
        'bookTitleBlock', 'bookMetaBlock', 'stackGroupBlock', 'linkBlock',
        'stackNameStaticBlock', 'stackNameLinkBlock', 'stackLineBlock',
        'inventoryTitleBlock', 'inventoryToggleBlock', 'inventoryLabelBlock',
        'inventoryItemBlock', 'toggle', 'toggleLabelRail', 'toggleLabelBar',
        'railText', 'railMarkLink', 'railToggle', 'railChevron',
        'railNavLink', 'railNavLinkCurrent', 'railElsewhereLink', 'railCue',
        'barNavText', 'barLink', 'barLinkCurrent', 'skipLink',
        'footerText', 'footerSignatureMark', 'footerSignatureNote',
        'footerNav', 'footerLink', 'footerColophon',
        'clockRail', 'clockFooter', 'accentMark', 'linkPlain',
        'figureCaption', 'metaBlock', 'teaserBlock', 'figureLinkBlock',
        'entryTitleBlock', 'entryTitleLinkedBlock',
        'entryTitleCompactBlock', 'entryTitleCompactLinkedBlock',
        'entryLink', 'segmentLink',
        // Utility presets (font-agnostic: use with fontVariant="serif" or "mono")
        'text12Primary', 'text13Primary', 'text13Secondary',
        'text14Primary', 'text14Secondary', 'text16Primary',
        'text14GroupLabel', 'text13Chip', 'text24Primary',
      ],
      control: { type: 'select' },
    },
    fontVariant: {
      options: ['serif', 'mono', 'inherit'],
      control: { type: 'select' },
    },
    light: {
      control: { type: 'boolean' },
    },
    as: {
      options: ['p', 'h1', 'h2', 'h3', 'h4', 'span', 'a', 'li', 'nav'],
      control: { type: 'select' },
    },
  },
}

export default meta
type Story = StoryObj<typeof Typography>

export const SectionHeading: Story = {
  args: { preset: 'sectionHeading', as: 'h2', children: 'Section Heading (24px serif)' },
}

export const Body: Story = {
  args: { preset: 'body', as: 'p', children: 'Body text in Newsreader serif, 19px' },
}

export const Intro: Story = {
  args: { preset: 'intro', as: 'p', children: 'Intro text in secondary color' },
}

export const Teaser: Story = {
  args: { preset: 'teaser', as: 'p', children: 'Teaser text in secondary color' },
}

export const EntryTitle: Story = {
  args: { preset: 'entryTitle', as: 'h3', children: 'Entry Title (serif)' },
}

export const EntryTitleCompact: Story = {
  args: { preset: 'entryTitleCompact', as: 'h3', children: 'Entry Title Compact' },
}

export const NoteTitle: Story = {
  args: { preset: 'noteTitle', as: 'h3', children: 'Note Title (italic, secondary)' },
}

export const GroupLabel: Story = {
  args: { preset: 'groupLabel', as: 'span', children: 'GROUP LABEL (mono, uppercase)' },
}

export const MetaLabel: Story = {
  args: { preset: 'metaLabel', as: 'span', children: 'META LABEL (mono, uppercase)' },
}

export const Caption: Story = {
  args: { preset: 'caption', as: 'p', children: 'Caption text (serif, secondary)' },
}

export const ControlLabel: Story = {
  args: { preset: 'controlLabel', as: 'span', children: 'Control Label (mono, secondary)' },
}

export const Colophon: Story = {
  args: { preset: 'colophon', as: 'p', children: 'Colophon text (serif, italic, secondary)' },
}

export const Mono14Primary: Story = {
  args: { preset: 'text14Primary', fontVariant: 'mono', as: 'span', children: 'Mono 14 Primary' },
}

export const Text16Primary: Story = {
  args: { preset: 'text16Primary', as: 'span', children: 'Text 16 Primary (serif)' },
}

export const AllRoles: Story = {
  render: () => (
    <div style={{ maxWidth: 600, padding: 20 }}>
      <Typography preset="sectionHeading" as="h1">Typography Roles</Typography>
      <Typography preset="body" as="p">This is the standard body role — Newsreader serif, 19px, leading 1.65.</Typography>
      <Typography preset="intro" as="p">Intro role — secondary color for introductory text.</Typography>
      <Typography preset="teaser" as="p">Teaser role — secondary color for teaser text.</Typography>
      <Typography preset="entryTitle" as="h3">Entry Title role — serif heading.</Typography>
      <Typography preset="entryTitleCompact" as="h3">Entry Title Compact role.</Typography>
      <Typography preset="noteTitle" as="h3">Note Title role — italic, secondary.</Typography>
      <Typography preset="groupLabel" as="span">GROUP LABEL</Typography>
      <Typography preset="metaLabel" as="span">META LABEL</Typography>
      <Typography preset="caption" as="p">Caption role — serif, secondary.</Typography>
      <Typography preset="controlLabel" as="span">Control Label — mono, secondary.</Typography>
      <Typography preset="colophon" as="p">Colophon role — serif, italic, secondary.</Typography>
      <Typography preset="text14Primary" fontVariant="mono" as="span">Mono 14 Utility Role</Typography>
      <Typography preset="text16Primary" as="span">Text 16 Utility Role (serif)</Typography>
    </div>
  ),
}