import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Presentational search palette on a native <dialog>.
// Receives all data (entries, searchEntries, translations) as props;
// owns only UI state (query, active selection, dialog ref).
// No data fetching happens here.
import { useEffect, useRef, useState } from 'react';
import { Typography } from '../../components/Typography/Typography.js';
import { EmptyState } from '../../components/EmptyState/EmptyState.js';
/** Where a result lives: its plugin when it has one, then its type. */
const trail = (h) => [h.plugin, h.type].filter(Boolean).join(' · ');
/** The text with the typed words marked, as React nodes (never as HTML). */
const marked = (text, query, onCard) => {
    const terms = query.toLowerCase().split(/[\s-]+/).filter(Boolean);
    if (!terms.length)
        return text;
    const pattern = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    return text.split(new RegExp(`(${pattern})`, 'gi')).map((part, i) => i % 2 === 1 ? (_jsx("mark", { className: `bg-transparent font-semibold ${onCard ? 'text-text-primary underline' : 'text-accent-text-small'}`, children: part }, i)) : (part));
};
// Abstract search palette. All wiki-specific data is injected via props;
// this file imports nothing from outside the design system.
export function Palette({ lang, basePath, t, entries, failed, onRetry, searchEntries, resultIcon, openEvent, onOpen, }) {
    const s = t(lang);
    const dialog = useRef(null);
    const inputEl = useRef(null);
    const [q, setQ] = useState('');
    const [active, setActive] = useState(0);
    const open = () => {
        if (!dialog.current?.open)
            dialog.current?.showModal();
        inputEl.current?.focus();
        onOpen();
    };
    useEffect(() => {
        const onKey = (e) => {
            const el = document.activeElement;
            const typing = !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
            if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                open();
            }
            else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
                e.preventDefault();
                open();
            }
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener(openEvent, open);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener(openEvent, open);
        };
    }, [openEvent, onOpen]);
    // Keyboard moves can leave the active row below the fold of the list.
    useEffect(() => {
        document.getElementById(`palette-opt-${active}`)?.scrollIntoView({ block: 'nearest' });
    }, [active]);
    const hits = q.trim() && entries ? searchEntries(entries, q, 8) : [];
    const href = (h) => `${basePath()}/${lang}/${h.path}`;
    const go = (h) => {
        dialog.current?.close();
        window.location.href = href(h);
    };
    return (_jsx("dialog", { ref: dialog, "aria-label": s.paletteLabel, className: "m-auto mt-64 w-full max-w-measure rounded-8 border border-border-subtle bg-surface-page p-0 text-text-primary backdrop:bg-surface-dark/60 max-phone:m-0 max-phone:h-dvh max-phone:max-h-none max-phone:w-screen max-phone:max-w-none max-phone:rounded-none", onClose: () => {
            setQ('');
            setActive(0);
        }, onClick: (e) => {
            if (e.target === dialog.current)
                dialog.current?.close();
        }, children: _jsxs("div", { className: "flex flex-col gap-12 p-16 max-phone:h-full", children: [_jsxs("div", { className: "flex items-center gap-8", children: [_jsxs("div", { className: "relative w-full", children: [_jsx("input", { ref: inputEl, type: "search", role: "combobox", "aria-expanded": hits.length > 0, "aria-controls": "palette-results", "aria-activedescendant": hits.length > 0 ? `palette-opt-${active}` : undefined, "aria-label": s.paletteLabel, placeholder: s.palettePlaceholder, value: q, className: "search-clearless box-border min-h-48 w-full rounded-8 border border-text-secondary bg-surface-page pr-48 pl-12 font-mono text-body text-text-primary", onChange: (e) => {
                                        setQ(e.target.value);
                                        setActive(0);
                                    }, onKeyDown: (e) => {
                                        if (e.key === 'ArrowDown') {
                                            e.preventDefault();
                                            setActive((a) => Math.min(a + 1, Math.max(hits.length - 1, 0)));
                                        }
                                        else if (e.key === 'ArrowUp') {
                                            e.preventDefault();
                                            setActive((a) => Math.max(a - 1, 0));
                                        }
                                        else if (e.key === 'Enter' && hits[active]) {
                                            e.preventDefault();
                                            go(hits[active]);
                                        }
                                    } }), q ? (_jsx("button", { type: "button", "aria-label": s.paletteClear ?? 'Clear search', onClick: () => {
                                        setQ('');
                                        inputEl.current?.focus();
                                    }, className: "absolute top-2 right-2 h-44 w-44 cursor-pointer rounded-8 border-0 bg-transparent font-mono text-body text-text-secondary active:bg-surface-card", children: "\u00D7" })) : null] }), _jsx("button", { type: "button", className: "hidden min-h-44 rounded-8 border border-border-subtle bg-transparent px-12 active:bg-surface-card max-phone:block", onClick: () => dialog.current?.close(), children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: s.paletteClose ?? 'Close' }) })] }), _jsx("ul", { id: "palette-results", role: "listbox", "aria-label": s.paletteLabel, className: `flex max-h-palette flex-col overflow-y-auto max-phone:max-h-none max-phone:min-h-0 ${hits.length > 0 ? 'max-phone:flex-1' : ''}`, children: hits.map((h, i) => (_jsx("li", { id: `palette-opt-${i}`, role: "option", "aria-selected": i === active, className: "border-0 border-t border-solid border-border-subtle", children: _jsxs("a", { tabIndex: -1, href: href(h), className: `flex min-h-56 items-center gap-12 px-12 py-8 text-text-primary no-underline active:bg-surface-card ${i === active ? 'rounded-8 bg-surface-card' : ''}`, children: [resultIcon ? _jsx("span", { "aria-hidden": "true", className: "flex flex-none text-text-secondary", children: resultIcon(h) }) : null, _jsxs("span", { className: "flex min-w-0 flex-col", children: [_jsx("span", { className: "truncate", children: _jsx(Typography, { preset: "regular", fontVariant: "mono", weight: "semibold", as: "span", children: marked(h.type === 'plugin' ? h.title : h.name, q, i === active) }) }), _jsx("span", { className: "truncate", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", as: "span", children: trail(h) }) })] })] }) }, `${h.type}-${h.name}`))) }), q.trim() && !entries && !failed ? (_jsx("div", { "aria-live": "polite", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "p", children: s.paletteLoading ?? 'Loading…' }) })) : null, !entries && failed ? (_jsxs("div", { "aria-live": "polite", className: "flex flex-wrap items-center gap-12", children: [_jsx(Typography, { preset: "small", fontVariant: "mono", as: "p", children: s.paletteError ?? 'Search did not load.' }), _jsx("button", { type: "button", className: "min-h-44 rounded-8 border border-border-subtle bg-transparent px-12 text-text-primary active:bg-surface-card", onClick: onRetry, children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: s.paletteRetry ?? 'Try again' }) })] })) : null, q.trim() && entries && hits.length === 0 ? (_jsx(EmptyState, { message: `${s.paletteEmpty} “${q}”`, actionLabel: s.paletteClear ?? 'Clear search', onAction: () => {
                        setQ('');
                        inputEl.current?.focus();
                    } })) : null, _jsx("div", { className: "max-phone:hidden", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "p", children: s.paletteHelp }) })] }) }));
}
//# sourceMappingURL=Palette.js.map