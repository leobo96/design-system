import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Chip } from './Chip';
const meta = {
    title: 'Chip',
    component: Chip,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            options: ['default', 'guide'],
            control: { type: 'select' },
        },
    },
};
export default meta;
export const Default = {
    args: {
        children: 'Overview',
        variant: 'default',
    },
};
export const Guide = {
    args: {
        children: 'How-to guide',
        variant: 'guide',
    },
};
export const BothVariants = {
    render: () => (_jsxs("div", { style: { display: 'flex', gap: 12, padding: 20 }, children: [_jsx(Chip, { variant: "default", children: "Overview" }), _jsx(Chip, { variant: "guide", children: "How-to guide" }), _jsx(Chip, { variant: "default", children: "Reference" })] })),
};
//# sourceMappingURL=Chip.stories.js.map