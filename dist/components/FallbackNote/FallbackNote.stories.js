import { FallbackNote } from './FallbackNote';
const meta = {
    title: 'FallbackNote',
    component: FallbackNote,
    tags: ['autodocs'],
    argTypes: {
        text: { control: 'text' },
    },
};
export default meta;
export const Default = {
    args: {
        text: 'not yet translated — showing English',
    },
};
export const CustomText = {
    args: {
        text: 'This page is available in Italian only',
    },
};
//# sourceMappingURL=FallbackNote.stories.js.map