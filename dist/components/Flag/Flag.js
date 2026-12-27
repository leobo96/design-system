import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** A 20x14 flag beside a language: decorative, the name carries the meaning. */
export function Flag({ code }) {
    if (code !== "en" && code !== "it")
        return null;
    return (_jsx("svg", { "aria-hidden": "true", width: "20", height: "14", viewBox: "0 0 20 14", className: "flex-none rounded-2", children: code === "it" ? (_jsxs(_Fragment, { children: [_jsx("rect", { width: "20", height: "14", fill: "#fff" }), _jsx("rect", { width: "7", height: "14", fill: "#009246" }), _jsx("rect", { x: "13", width: "7", height: "14", fill: "#CE2B37" })] })) : (_jsxs(_Fragment, { children: [_jsx("rect", { width: "20", height: "14", fill: "#012169" }), _jsx("path", { d: "M0 0L20 14M20 0L0 14", stroke: "#fff", strokeWidth: "3" }), _jsx("path", { d: "M0 0L20 14M20 0L0 14", stroke: "#C8102E", strokeWidth: "1.4" }), _jsx("path", { d: "M10 0V14M0 7H20", stroke: "#fff", strokeWidth: "4.6" }), _jsx("path", { d: "M10 0V14M0 7H20", stroke: "#C8102E", strokeWidth: "2.6" })] })) }));
}
//# sourceMappingURL=Flag.js.map