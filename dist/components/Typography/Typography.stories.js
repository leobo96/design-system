import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from './Typography';
const meta = {
    title: 'Typography',
    component: Typography,
    tags: ['autodocs'],
    argTypes: {
        preset: {
            options: [
                'sectionHeading', 'body', 'intro', 'teaser', 'entryTitle',
                'entryTitleCompact', 'noteTitle', 'groupLabel', 'metaLabel',
                'caption', 'controlLabel', 'colophon',
            ],
            control: { type: 'select' },
        },
        as: {
            options: ['p', 'h1', 'h2', 'h3', 'h4', 'span', 'a', 'li', 'nav'],
            control: { type: 'select' },
        },
    },
};
export default meta;
export const SectionHeading = {
    args: { preset: 'sectionHeading', as: 'h2', children: 'Section Heading (24px serif)' },
};
export const Body = {
    args: { preset: 'body', as: 'p', children: 'Body text in Newsreader serif, 19px' },
};
export const Intro = {
    args: { preset: 'intro', as: 'p', children: 'Intro text in secondary color' },
};
export const Teaser = {
    args: { preset: 'teaser', as: 'p', children: 'Teaser text in secondary color' },
};
export const EntryTitle = {
    args: { preset: 'entryTitle', as: 'h3', children: 'Entry Title (serif)' },
};
export const EntryTitleCompact = {
    args: { preset: 'entryTitleCompact', as: 'h3', children: 'Entry Title Compact' },
};
export const NoteTitle = {
    args: { preset: 'noteTitle', as: 'h3', children: 'Note Title (italic, secondary)' },
};
export const GroupLabel = {
    args: { preset: 'groupLabel', as: 'span', children: 'GROUP LABEL (mono, uppercase)' },
};
export const MetaLabel = {
    args: { preset: 'metaLabel', as: 'span', children: 'META LABEL (mono, uppercase)' },
};
export const Caption = {
    args: { preset: 'caption', as: 'p', children: 'Caption text (serif, secondary)' },
};
export const ControlLabel = {
    args: { preset: 'controlLabel', as: 'span', children: 'Control Label (mono, secondary)' },
};
export const Colophon = {
    args: { preset: 'colophon', as: 'p', children: 'Colophon text (serif, italic, secondary)' },
};
export const AllRoles = {
    render: () => (_jsxs("div", { style: { maxWidth: 600, padding: 20 }, children: [_jsx(Typography, { preset: "sectionHeading", as: "h1", children: "Typography Roles" }), _jsx(Typography, { preset: "body", as: "p", children: "This is the standard body role \u2014 Newsreader serif, 19px, leading 1.65." }), _jsx(Typography, { preset: "intro", as: "p", children: "Intro role \u2014 secondary color for introductory text." }), _jsx(Typography, { preset: "teaser", as: "p", children: "Teaser role \u2014 secondary color for teaser text." }), _jsx(Typography, { preset: "entryTitle", as: "h3", children: "Entry Title role \u2014 serif heading." }), _jsx(Typography, { preset: "entryTitleCompact", as: "h3", children: "Entry Title Compact role." }), _jsx(Typography, { preset: "noteTitle", as: "h3", children: "Note Title role \u2014 italic, secondary." }), _jsx(Typography, { preset: "groupLabel", as: "span", children: "GROUP LABEL" }), _jsx(Typography, { preset: "metaLabel", as: "span", children: "META LABEL" }), _jsx(Typography, { preset: "caption", as: "p", children: "Caption role \u2014 serif, secondary." }), _jsx(Typography, { preset: "controlLabel", as: "span", children: "Control Label \u2014 mono, secondary." }), _jsx(Typography, { preset: "colophon", as: "p", children: "Colophon role \u2014 serif, italic, secondary." })] })),
};
//# sourceMappingURL=Typography.stories.js.map