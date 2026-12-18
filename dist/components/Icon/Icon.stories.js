import { Icon } from './Icon';
const meta = {
    title: 'Icon',
    component: Icon,
    tags: ['autodocs'],
    argTypes: {
        id: {
            options: ['external'],
            control: { type: 'select' },
        },
    },
};
export default meta;
export const External = {
    args: {
        id: 'external',
    },
};
//# sourceMappingURL=Icon.stories.js.map