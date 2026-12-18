import { InstallCommand } from './InstallCommand';
const meta = {
    title: 'InstallCommand',
    component: InstallCommand,
    tags: ['autodocs'],
    argTypes: {
        command: { control: 'text' },
        copiedLabel: { control: 'text' },
        copyLabel: { control: 'text' },
    },
};
export default meta;
export const Default = {
    args: {
        command: 'npm install @leobo96/design-system',
    },
};
export const CustomLabels = {
    args: {
        command: 'pip install my-package',
        copyLabel: 'Copy command',
        copiedLabel: 'Copied!',
    },
};
export const LongCommand = {
    args: {
        command: 'npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch',
    },
};
//# sourceMappingURL=InstallCommand.stories.js.map