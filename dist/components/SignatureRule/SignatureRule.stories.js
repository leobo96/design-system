import { SignatureRule } from './SignatureRule';
const meta = {
    title: 'SignatureRule',
    component: SignatureRule,
    tags: ['autodocs'],
    argTypes: {
        intro: { control: 'boolean' },
    },
};
export default meta;
export const Default = {
    args: {
        intro: false,
    },
};
export const WithIntro = {
    args: {
        intro: true,
    },
};
//# sourceMappingURL=SignatureRule.stories.js.map