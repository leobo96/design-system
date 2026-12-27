import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// The language button (flag and caret) and the list it discloses. The list is
// fixed to the button, so a rail's clipping never cuts it, and opens upward
// when there is no room below. Options are links, so this is a disclosure and
// not a listbox.
import { useEffect, useId, useRef, useState } from "react";
import { Flag } from "../Flag/Flag.js";
import { CONTROL_BOX } from "../IconButton/IconButton.js";
const ROW = "box-border flex min-h-44 w-full cursor-pointer items-center gap-12 border-0 px-12 font-mono text-regular text-text-primary no-underline hover:bg-surface-card active:bg-surface-card";
export function LanguageSwitch({ label, current, options, onSelect }) {
    const [place, setPlace] = useState(null);
    const open = place !== null;
    const wrap = useRef(null);
    const button = useRef(null);
    const id = useId();
    const close = () => setPlace(null);
    const toggle = () => {
        if (open || !button.current)
            return close();
        // Safari does not focus a clicked button: without it Esc and Tab away
        // never reach the switch.
        button.current.focus();
        const box = button.current.getBoundingClientRect();
        const height = options.length * 44 + 8;
        const left = Math.max(4, Math.min(box.left, window.innerWidth - 184));
        setPlace(box.bottom + height > window.innerHeight ? { left, bottom: window.innerHeight - box.top + 4 } : { left, top: box.bottom + 4 });
    };
    useEffect(() => {
        if (!open)
            return;
        const outside = (e) => {
            if (!wrap.current?.contains(e.target))
                close();
        };
        document.addEventListener("pointerdown", outside);
        window.addEventListener("scroll", outside, true);
        window.addEventListener("resize", close);
        return () => {
            document.removeEventListener("pointerdown", outside);
            window.removeEventListener("scroll", outside, true);
            window.removeEventListener("resize", close);
        };
    }, [open]);
    const onKeyDown = (e) => {
        if (e.key !== "Escape" || !open)
            return;
        // Keeps a surrounding menu dialog open.
        e.preventDefault();
        e.stopPropagation();
        close();
        button.current?.focus();
    };
    return (_jsxs("span", { ref: wrap, className: "inline-flex", onKeyDown: onKeyDown, onBlur: (e) => {
            if (e.relatedTarget && !wrap.current?.contains(e.relatedTarget))
                close();
        }, children: [_jsxs("button", { ref: button, type: "button", "aria-label": label, "aria-expanded": open, "aria-controls": id, className: CONTROL_BOX, onClick: toggle, children: [options.find((o) => o.code === current)?.flag ?? _jsx(Flag, { code: current }), _jsx("span", { "aria-hidden": "true", children: "\u25BE" })] }), _jsx("ul", { id: id, hidden: !open, style: place ?? undefined, className: "fixed z-50 m-0 w-sidebar-menu overflow-hidden rounded-8 border border-border-subtle bg-surface-page p-0", children: options.map((o) => {
                    const on = o.code === current;
                    const look = `${ROW} ${on ? "bg-surface-card font-semibold" : "bg-transparent"}`;
                    const body = (_jsxs(_Fragment, { children: [o.flag ?? _jsx(Flag, { code: o.code }), _jsx("span", { lang: o.code, className: "flex-1 text-left", children: o.label }), on ? _jsx("span", { "aria-hidden": "true", children: "\u2713" }) : null] }));
                    const pick = () => {
                        close();
                        // Without a page load the list is gone while focus is inside it.
                        if (!o.href)
                            button.current?.focus();
                        onSelect?.(o.code);
                    };
                    return (_jsx("li", { children: o.href ? (_jsx("a", { href: o.href, hrefLang: o.code, "aria-current": on ? "true" : undefined, className: look, onClick: pick, children: body })) : (_jsx("button", { type: "button", "aria-current": on ? "true" : undefined, className: look, onClick: pick, children: body })) }, o.code));
                }) })] }));
}
//# sourceMappingURL=LanguageSwitch.js.map