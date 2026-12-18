import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { SectionGroup } from './SectionGroup';
const meta = {
    title: 'SectionGroup',
    component: SectionGroup,
    tags: ['autodocs'],
    argTypes: {
        headingClassName: { control: 'text' },
    },
};
export default meta;
export const Default = {
    args: {
        label: 'Group Label',
        children: _jsx("p", { children: "Group content goes here." }),
    },
};
export const WithHeadingClass = {
    args: {
        label: 'Custom Group',
        headingClassName: 'text-text-primary',
        children: _jsx("p", { children: "Group content with custom heading style." }),
    },
};
export const WithWrapperClass = {
    args: {
        label: 'Group with Wrapper Class',
        className: 'border-t border-border-subtle pt-24',
        headingClassName: 'text-text-primary',
        children: _jsx("p", { children: "Group content with wrapper class." }),
    },
};
export const MultipleChildren = {
    args: {
        label: 'Multiple Children',
        className: 'mt-28 first-of-type:mt-8',
        children: (_jsxs(_Fragment, { children: [_jsx("p", { children: "First child content." }), _jsx("p", { children: "Second child content." })] })),
    },
};
//# sourceMappingURL=SectionGroup.stories.js.map