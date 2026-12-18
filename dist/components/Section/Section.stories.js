import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Section } from './Section';
const meta = {
    title: 'Section',
    component: Section,
    tags: ['autodocs'],
    argTypes: {
        rhythm: {
            options: ['default', 'narrow'],
            control: { type: 'select' },
        },
    },
};
export default meta;
export const Default = {
    args: {
        id: 'default-section',
        heading: 'Default Section',
        rhythm: 'default',
        children: _jsx("p", { children: "This is the default section with 72px vertical padding." }),
    },
};
export const Narrow = {
    args: {
        id: 'narrow-section',
        heading: 'Narrow Section',
        rhythm: 'narrow',
        children: _jsx("p", { children: "This is the narrow section with 64px vertical padding." }),
    },
};
export const WithChildren = {
    args: {
        id: 'section-with-children',
        heading: 'Section with Rich Children',
        rhythm: 'default',
        children: (_jsxs(_Fragment, { children: [_jsx("p", { children: "First paragraph of content." }), _jsx("p", { children: "Second paragraph of content." })] })),
    },
};
//# sourceMappingURL=Section.stories.js.map