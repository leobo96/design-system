import { Button } from './Button';
const meta = {
    title: 'Button',
    component: Button,
    tags: ['autodocs'],
};
export default meta;
export const Default = {
    args: {
        children: 'Click me',
    },
};
export const WithType = {
    args: {
        children: 'Submit',
        type: 'submit',
    },
};
export const Disabled = {
    args: {
        children: 'Disabled Button',
        disabled: true,
    },
};
//# sourceMappingURL=Button.stories.js.map