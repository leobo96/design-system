import { LinkRow } from './LinkRow';
const meta = {
    title: 'LinkRow',
    component: LinkRow,
    tags: ['autodocs'],
    argTypes: {
        phone: { control: 'boolean' },
    },
};
export default meta;
export const Default = {
    args: {
        href: '/plugins/qa/',
        label: 'QA Plugin',
        description: 'QA sign-off capabilities',
        meta: 'QA · 3 skills',
    },
};
export const WithAllFields = {
    args: {
        href: '/plugins/guard/',
        label: 'Guard Plugin',
        description: 'Guard hooks and lint rules',
        meta: 'QA · 5 skills',
        titleClassName: 'font-serif text-entryTitleCompact phone:w-sidebar',
        descriptionClassName: 'text-text-secondary',
        metaClassName: 'font-mono text-13 text-text-secondary',
    },
};
export const WithoutDescription = {
    args: {
        href: '/plugins/guard/',
        label: 'Guard Plugin',
        meta: 'QA · 5 skills',
    },
};
export const WithoutMeta = {
    args: {
        href: '/plugins/guard/',
        label: 'Guard Plugin',
        description: 'Guard hooks and lint rules',
    },
};
export const WithoutPhone = {
    args: {
        href: '/plugins/qa/',
        label: 'QA Plugin',
        description: 'QA sign-off capabilities',
        meta: 'QA · 3 skills',
        phone: false,
    },
};
//# sourceMappingURL=LinkRow.stories.js.map