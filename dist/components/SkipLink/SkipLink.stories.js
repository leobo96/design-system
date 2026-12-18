import { SkipLink } from './SkipLink';
const meta = {
    title: 'SkipLink',
    component: SkipLink,
    tags: ['autodocs'],
    argTypes: {
        to: { control: 'text' },
        className: { control: 'text' },
    },
};
export default meta;
export const Default = {
    args: {
        children: 'Skip to main content',
        to: 'main',
    },
};
export const CustomTarget = {
    args: {
        children: 'Skip to navigation',
        to: 'nav',
    },
};
export const CustomText = {
    args: {
        children: 'Jump to content',
        to: 'content',
    },
};
//# sourceMappingURL=SkipLink.stories.js.map