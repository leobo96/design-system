import { MilanTime } from './MilanTime';
const meta = {
    title: 'MilanTime',
    component: MilanTime,
    tags: ['autodocs'],
    argTypes: {
        place: {
            options: ['rail', 'footer'],
            control: { type: 'select' },
        },
    },
};
export default meta;
export const Rail = {
    args: {
        place: 'rail',
    },
};
export const Footer = {
    args: {
        place: 'footer',
    },
};
//# sourceMappingURL=MilanTime.stories.js.map