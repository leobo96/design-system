import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef } from "react";
/** A labelled search field that filters the page; Esc or the × empties it. */
export function FilterField({ label, value, onChange, clearLabel }) {
    const id = useId();
    const field = useRef(null);
    return (_jsxs("div", { className: "flex flex-col gap-8", children: [_jsx("label", { htmlFor: id, className: "font-mono text-small text-text-secondary", children: label }), _jsxs("div", { className: "relative", children: [_jsx("input", { ref: field, id: id, type: "search", value: value, onChange: (e) => onChange(e.target.value), onKeyDown: (e) => {
                            if (e.key === "Escape" && value) {
                                e.preventDefault();
                                onChange("");
                            }
                        }, className: "search-clearless box-border h-48 w-full rounded-8 border border-text-secondary bg-transparent pr-48 pl-12 font-mono text-body text-text-primary" }), value ? (_jsx("button", { type: "button", "aria-label": clearLabel, onClick: () => {
                            onChange("");
                            field.current?.focus();
                        }, className: "absolute top-2 right-2 h-44 w-44 cursor-pointer rounded-8 border-0 bg-transparent font-mono text-body text-text-secondary active:bg-surface-card", children: "\u00D7" })) : null] })] }));
}
//# sourceMappingURL=FilterField.js.map