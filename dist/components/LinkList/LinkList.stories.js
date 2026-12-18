import { LinkList } from './LinkList';
const meta = {
    title: 'LinkList',
    component: LinkList,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            options: ['default', 'card', 'tight'],
            control: { type: 'select' },
        },
    },
};
export default meta;
const items = [
    {
        href: '/plugins/qa/',
        label: 'QA Plugin',
        description: 'QA sign-off capabilities',
        meta: 'QA · 3 skills',
    },
    {
        href: '/plugins/guard/',
        label: 'Guard Plugin',
        description: 'Guard hooks and lint rules',
        meta: 'QA · 5 skills',
    },
    {
        href: '/plugins/delivery/',
        label: 'Delivery Plugin',
        description: 'Delivery and release skills',
        meta: 'Delivery · 2 skills',
    },
];
export const Default = {
    args: {
        items,
        variant: 'default',
    },
};
export const Card = {
    args: {
        items,
        variant: 'card',
    },
};
export const Tight = {
    args: {
        items,
        variant: 'tight',
    },
};
//# sourceMappingURL=LinkList.stories.js.map