import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ThemeToggle } from './ThemeToggle';
const meta = {
    title: 'ThemeToggle',
    component: ThemeToggle,
    tags: ['autodocs'],
    argTypes: {
        theme: {
            options: ['light', 'dark'],
            control: { type: 'select' },
        },
        placement: {
            options: ['rail', 'bar'],
            control: { type: 'select' },
        },
    },
};
export default meta;
export const LightRail = {
    args: {
        theme: 'light',
        placement: 'rail',
    },
};
export const DarkRail = {
    args: {
        theme: 'dark',
        placement: 'rail',
    },
};
export const LightBar = {
    args: {
        theme: 'light',
        placement: 'bar',
    },
};
export const DarkBar = {
    args: {
        theme: 'dark',
        placement: 'bar',
    },
};
export const BothPlacements = {
    render: () => (_jsxs("div", { style: { display: 'flex', gap: 24, padding: 20 }, children: [_jsx(ThemeToggle, { theme: "light", placement: "rail", onToggleTheme: () => { } }), _jsx(ThemeToggle, { theme: "dark", placement: "rail", onToggleTheme: () => { } }), _jsx(ThemeToggle, { theme: "light", placement: "bar", onToggleTheme: () => { } }), _jsx(ThemeToggle, { theme: "dark", placement: "bar", onToggleTheme: () => { } })] })),
};
//# sourceMappingURL=ThemeToggle.stories.js.map