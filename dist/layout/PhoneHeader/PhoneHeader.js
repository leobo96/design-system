import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// The header up to 1023px: brand, theme switch, search, language and the menu
// button. Below 390px theme and language move into the menu. The menu is a
// modal dialog with the same header row, so focus stays inside, Esc closes it
// and focus returns to the menu button.
import { useEffect, useRef } from "react";
import { Icon } from "../../components/Icon/Icon.js";
import { IconButton } from "../../components/IconButton/IconButton.js";
import { LanguageSwitch } from "../../components/LanguageSwitch/LanguageSwitch.js";
import { ThemeToggle } from "../../components/ThemeToggle/ThemeToggle.js";
import { Typography } from "../../components/Typography/Typography.js";
const ROW = "box-border flex h-header items-center gap-4 border-b border-border-subtle bg-surface-page px-20 tiny:px-8";
const MENU_ROW = "min-h-44 items-center justify-between gap-12 border-b border-border-subtle";
function Items({ items }) {
    return (_jsx("ul", { className: "flex flex-col", children: items.map((i) => (_jsxs("li", { children: [_jsx("a", { href: i.href, "aria-current": i.current ? (i.href.startsWith("#") ? "true" : "page") : undefined, onClick: i.onClick, className: `flex ${MENU_ROW} no-underline active:bg-surface-card ${i.current ? "font-semibold text-accent-text-small" : "text-text-primary"}`, children: _jsx(Typography, { preset: "quiet", tone: "inherit", weight: i.current ? "semibold" : undefined, as: "span", children: i.label }) }), i.sections ? (_jsx("div", { className: "pl-16", children: _jsx(Groups, { groups: i.sections }) })) : null] }, i.href))) }));
}
function Groups({ groups }) {
    return groups.map((g) => (_jsxs("div", { className: "flex flex-col", children: [g.title ? (_jsx("div", { className: "pt-16", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", uppercase: true, spaced: true, children: g.title }) })) : null, _jsx(Items, { items: g.items })] }, g.id)));
}
export function PhoneHeader({ brand, theme, search, language, menu }) {
    const dialog = useRef(null);
    const opener = useRef(null);
    const navigated = useRef(false);
    const open = () => {
        navigated.current = false;
        dialog.current?.showModal();
        document.documentElement.style.overflow = "hidden";
        dialog.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "center" });
    };
    const close = () => dialog.current?.close();
    const onClose = () => {
        document.documentElement.style.overflow = "";
        if (!navigated.current)
            opener.current?.focus();
    };
    // A link closes the menu, a same-page anchor included.
    const onLinkClick = (e) => {
        if (!e.target.closest("a"))
            return;
        navigated.current = true;
        close();
    };
    useEffect(() => {
        const rail = window.matchMedia("(min-width: 1024px)");
        rail.addEventListener("change", close);
        return () => {
            rail.removeEventListener("change", close);
            document.documentElement.style.overflow = "";
        };
    }, []);
    const controls = (_jsxs(_Fragment, { children: [theme ? _jsx("span", { "data-needs-js": true, className: "inline-flex slim:hidden", children: _jsx(ThemeToggle, { ...theme, showWord: false }) }) : null, search ? (_jsx("span", { "data-needs-js": true, className: "inline-flex", children: _jsx(IconButton, { label: search.label, onClick: () => { close(); search.onClick(); }, children: _jsx(Icon, { id: "search" }) }) })) : null, language ? _jsx("span", { "data-needs-js": true, className: "inline-flex slim:hidden", children: _jsx(LanguageSwitch, { ...language }) }) : null] }));
    return (_jsxs(_Fragment, { children: [_jsxs("header", { className: `${ROW} sticky top-0 z-40 wide:hidden print:hidden!`, children: [_jsx("span", { className: "mr-auto flex", children: brand }), controls, _jsx("span", { "data-needs-js": true, className: "inline-flex", children: _jsx(IconButton, { ref: opener, label: menu.label, "aria-expanded": false, "aria-haspopup": "dialog", onClick: open, children: _jsx(Icon, { id: "menu" }) }) })] }), _jsxs("noscript", { children: [_jsx("style", { children: "[data-needs-js]{display:none!important}" }), _jsxs("nav", { "aria-label": menu.navLabel, className: "px-20 wide:hidden tiny:px-8", children: [_jsx(Groups, { groups: menu.groups }), language ? (_jsx(Items, { items: language.options.flatMap((o) => (o.href ? [{ label: o.label, href: o.href, current: o.code === language.current }] : [])) })) : null] })] }), _jsxs("dialog", { ref: dialog, "aria-label": menu.navLabel, onClose: onClose, className: "m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-surface-page p-0 text-text-primary", children: [_jsxs("div", { className: `${ROW} sticky top-0 z-10`, onClick: onLinkClick, children: [_jsx("span", { className: "mr-auto flex", children: brand }), controls, _jsx(IconButton, { label: menu.closeLabel, "aria-expanded": true, onClick: close, children: _jsx(Icon, { id: "close" }) })] }), _jsxs("div", { className: "px-20 pt-16 pb-32 tiny:px-8", onClick: onLinkClick, children: [_jsx("nav", { "aria-label": menu.navLabel, children: _jsx(Groups, { groups: menu.groups }) }), theme ? (_jsxs("div", { className: `${MENU_ROW} hidden slim:flex`, children: [_jsx(Typography, { preset: "quiet", as: "span", children: menu.themeRowLabel ?? "Theme" }), _jsx(ThemeToggle, { ...theme, showWord: true })] })) : null, language ? (_jsxs("div", { className: `${MENU_ROW} hidden slim:flex`, children: [_jsx(Typography, { preset: "quiet", as: "span", children: menu.languageRowLabel ?? "Language" }), _jsx(LanguageSwitch, { ...language })] })) : null, menu.footer ? _jsx("div", { className: "pt-8", children: menu.footer }) : null] })] })] }));
}
//# sourceMappingURL=PhoneHeader.js.map