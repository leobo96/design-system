import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography.js";
const link = tv({
    base: "flex min-h-44 items-center border-l-2 px-12 no-underline",
    variants: {
        current: {
            true: "border-accent-text-small text-accent-text-small",
            false: "border-border-subtle text-text-secondary",
        },
    },
});
/**
 * In-page table of contents with native hash links. The active item follows
 * scroll (IntersectionObserver); a clicked item wins for one second, because
 * the last short section can never reach the top. `rail` is a titled nav,
 * `dropdown` a collapsible one; where each shows (breakpoint, width, sticky
 * offset) is the caller's wrapper. Renders nothing under two headings.
 */
export function OnThisPage({ label, headings, variant, }) {
    const [active, setActive] = useState(headings[0]?.id ?? "");
    const lockUntil = useRef(0);
    useEffect(() => {
        if (headings.length < 2 || typeof IntersectionObserver === "undefined")
            return;
        const io = new IntersectionObserver((entries) => {
            if (Date.now() < lockUntil.current)
                return;
            const visible = entries
                .filter((e) => e.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
            if (visible)
                setActive(visible.target.id);
        }, { rootMargin: "0% 0% -70% 0%" });
        headings.forEach((h) => {
            const el = document.getElementById(h.id);
            if (el)
                io.observe(el);
        });
        return () => io.disconnect();
    }, [headings]);
    if (headings.length < 2)
        return null;
    const list = (_jsx("ul", { className: "flex flex-col", children: headings.map((h) => (_jsx("li", { children: _jsx("a", { href: `#${h.id}`, "aria-current": active === h.id ? "location" : undefined, onClick: () => {
                    lockUntil.current = Date.now() + 1000;
                    setActive(h.id);
                }, className: link({ current: active === h.id }), children: _jsx(Typography, { preset: "regular", fontVariant: "inherit", tone: "inherit", as: "span", children: h.title }) }) }, h.id))) }));
    if (variant === "dropdown")
        return (_jsxs("details", { className: "border border-border-subtle px-12", children: [_jsx("summary", { className: "flex min-h-44 cursor-pointer items-center text-small tracking-120", children: _jsx(Typography, { preset: "small", uppercase: true, fontVariant: "mono", tone: "secondary", as: "span", children: label }) }), list] }));
    return (_jsxs("nav", { "aria-label": label, className: "flex flex-col gap-8", children: [_jsx("div", { className: "text-small tracking-120", children: _jsx(Typography, { preset: "small", uppercase: true, fontVariant: "mono", tone: "secondary", as: "p", children: label }) }), list] }));
}
//# sourceMappingURL=OnThisPage.js.map