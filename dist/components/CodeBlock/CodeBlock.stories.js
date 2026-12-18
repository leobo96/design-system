import { CodeBlock } from './CodeBlock';
const meta = {
    title: 'CodeBlock',
    component: CodeBlock,
    tags: ['autodocs'],
    argTypes: {
        copy: { control: 'boolean' },
    },
};
export default meta;
export const Default = {
    args: {
        children: 'const message = "Hello, World!"\nconsole.log(message)',
    },
};
export const WithCopy = {
    args: {
        children: 'const { designSystem } = require("@leobo96/design-system")\nconsole.log(designSystem)',
        copy: true,
    },
};
//# sourceMappingURL=CodeBlock.stories.js.map