import { jsx as _jsx } from "react/jsx-runtime";
/** The bordered 44px box every header and rail control sits in. */
export const CONTROL_BOX = "inline-flex h-44 min-w-44 flex-none cursor-pointer items-center justify-center gap-8 rounded-8 border border-border-subtle bg-transparent px-8 font-mono text-small text-text-primary transition-colors duration-hover ease-out hover:border-text-primary active:bg-surface-card";
export function IconButton({ label, children, ...props }) {
    return (_jsx("button", { type: "button", "aria-label": label, title: label, ...props, className: CONTROL_BOX, children: children }));
}
//# sourceMappingURL=IconButton.js.map