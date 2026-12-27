import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const svg = (children) => (_jsx("svg", { "aria-hidden": "true", width: "20", height: "20", viewBox: "0 0 256 256", fill: "currentColor", className: "flex-none", children: children }));
const ICONS = {
    external: (_jsx("span", { className: "inline-block", "aria-hidden": "true", children: "\u2197" })),
    menu: svg(_jsx("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" })),
    close: svg(_jsx("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })),
    search: svg(_jsxs(_Fragment, { children: [_jsx("path", { d: "M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z", opacity: "0.2" }), _jsx("path", { d: "M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })] })),
};
export function Icon({ id }) {
    return ICONS[id] ?? null;
}
//# sourceMappingURL=Icon.js.map