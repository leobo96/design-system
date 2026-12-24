import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx, tv } from "tailwind-variants/lite";
import { ExternalLink } from "../ExternalLink/ExternalLink.js";
import { Typography } from "../Typography/Typography.js";
import { RevealList } from "../RevealList/RevealList.js";
import { EntryTitle } from "./EntryTitle.js";
import { Segments } from "./Segments.js";
const entryBody = tv({
    base: "py-24",
    variants: { compact: { true: "max-phone:py-8" } },
});
const FIGURE_ROW = "grid grid-cols-entry-figure items-stretch gap-x-32 max-phone:grid-cols-entry-figure-phone max-phone:items-start max-phone:gap-x-16";
const TEXT_COLUMN = "col-2 row-1 flex min-w-size-0 flex-col justify-between";
const TITLE_NUDGE = "transition-nudge duration-ledger ease-out group-hover/entry:nudge-entry group-focus-within/entry:nudge-entry motion-reduce:group-hover/entry:transform-none motion-reduce:group-focus-within/entry:transform-none";
const POSTER_FRAME = "overflow-hidden rounded-8 border border-border-subtle";
const POSTER_GRADE = "transform-scale-zoom filter-cover dark:filter-cover-dark";
export function EntryItem({ entry, compact, }) {
    const hasFigure = Boolean(entry.image && entry.href);
    const teaserSegments = hasFigure
        ? entry.teaser.filter((segment) => !segment.href && segment.text.trim() !== ".")
        : entry.teaser;
    const figureLinkSegments = hasFigure
        ? entry.teaser.filter((segment) => segment.href)
        : [];
    const figure = entry.image && entry.href ? (_jsxs("figure", { className: "col-1 row-1 m-0 w-size-entry-figure-fit max-phone:w-size-entry-figure-fit-phone", children: [_jsx("div", { className: "block entry-figure-link", children: _jsx(ExternalLink, { href: entry.href, tabIndex: -1, "aria-hidden": "true", children: _jsx("span", { className: "grid aspect-entry-figure", children: _jsx("span", { className: POSTER_FRAME, children: _jsx("span", { className: "grid h-full w-full", children: _jsx("span", { className: POSTER_GRADE, children: _jsx("img", { className: "block h-full w-full object-cover", src: entry.image.src, alt: "", width: entry.image.width, height: entry.image.height, loading: "lazy" }) }) }) }) }) }) }), _jsx("figcaption", { className: "mt-8", children: _jsx(Typography, { preset: "body", as: "figcaption", children: entry.image.caption }) })] })) : null;
    return (_jsx(RevealList, { children: _jsx(RevealList.Item, { variant: "entry", linked: Boolean(entry.href), compact: compact, stack: true, children: _jsxs("div", { className: cx(entryBody({ compact }), figure && FIGURE_ROW), children: [_jsxs("div", { className: figure ? TEXT_COLUMN : undefined, children: [_jsx("div", { className: compact ? "mb-8 max-phone:mb-4" : "mb-8", children: _jsx("h3", { className: cx(entry.href && TITLE_NUDGE), children: entry.href ? (_jsx(ExternalLink, { className: cx("inline-block", compact ? "-my-12 py-12" : "-my-8 py-8", "no-underline"), href: entry.href, children: _jsx(EntryTitle, { entry: entry, linked: true }) })) : (_jsx(EntryTitle, { entry: entry })) }) }), entry.meta ? (_jsx("p", { className: "mb-8", children: entry.meta.split(" · ").map((segment, i) => (_jsxs("span", { children: [i > 0 ? " · " : null, _jsx(Typography, { preset: "small", fontVariant: "mono", weight: "normal", tone: "secondary", uppercase: true, as: "span", children: segment })] }, segment))) })) : null, _jsx("p", { className: "max-w-measure", children: _jsx(Typography, { preset: "body", weight: "normal", as: "span", children: _jsx(Segments, { segments: teaserSegments }) }) }), figureLinkSegments.length > 0 ? (_jsx("p", { className: "pt-8", children: _jsx(Segments, { segments: figureLinkSegments, tall: true }) })) : null] }), figure] }) }) }));
}
//# sourceMappingURL=EntryItem.js.map