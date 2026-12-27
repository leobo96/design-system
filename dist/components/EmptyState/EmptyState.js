import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
import { Icon } from "../Icon/Icon.js";
/** Nothing matched: says so and offers one way back. */
export function EmptyState({ message, actionLabel, onAction }) {
    return (_jsxs("div", { "aria-live": "polite", className: "flex flex-col items-center gap-8 rounded-8 border border-border-subtle px-16 py-32 text-center", children: [_jsx("span", { className: "text-text-secondary", children: _jsx(Icon, { id: "search" }) }), _jsx(Typography, { preset: "body", children: message }), actionLabel ? (_jsx("button", { type: "button", onClick: onAction, className: "min-h-44 cursor-pointer border-0 bg-transparent px-16 font-mono text-small text-accent-text-small underline active:bg-surface-card", children: actionLabel })) : null] }));
}
//# sourceMappingURL=EmptyState.js.map