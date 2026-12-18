import { DataList } from './DataList';
const meta = {
    title: 'DataList',
    component: DataList,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            options: ['default', 'compact'],
            control: { type: 'select' },
        },
    },
};
export default meta;
const items = [
    { label: 'Plugin', value: 'QA · 3 skills' },
    { label: 'Owner', value: 'leobo96' },
    { label: 'Version', value: '1.0.0' },
    { label: 'License', value: 'MIT' },
];
export const Default = {
    args: {
        items,
        variant: 'default',
    },
};
export const Compact = {
    args: {
        items,
        variant: 'compact',
    },
};
//# sourceMappingURL=DataList.stories.js.map