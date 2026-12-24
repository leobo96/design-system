import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Section } from "../../layout/Section/Section.js";
import { Typography } from "../Typography/Typography.js";
import { EntryItem } from "./EntryItem.js";
import { Segments } from "./Segments.js";
/* One sectioned list of ledger entries: intro, an optional lead entry,
   then the entry rows. Used by Projects (multi-group) and Notes (single
   list). HALVES lives here once instead of on every page. */
const HALVES = "grid grid-cols-halves gap-x-44 max-xl:grid-cols-fill";
export function EntryList({ id, heading, intro, entries, compact = false, rhythm, lead, groups, }) {
    return (_jsxs(Section, { id: id, heading: heading, rhythm: rhythm, children: [intro ? (_jsx("p", { className: "mb-16 max-w-measure", children: _jsx(Typography, { preset: "body", as: "span", children: intro }) })) : null, groups ? (groups.map((g) => (_jsxs("div", { className: "mt-28 first-of-type:mt-8", children: [_jsx("h3", { className: "mb-2", children: _jsx(Typography, { preset: "small", fontVariant: "mono", uppercase: true, spaced: true, tone: "secondary", as: "span", children: g.group }) }), g.intro ? (_jsx("p", { className: "mb-8 max-w-measure", children: _jsx(Segments, { segments: g.intro }) })) : null, g.lead ? (_jsx("ol", { children: _jsx(EntryItem, { entry: g.lead }) })) : null, _jsx("ol", { className: g.compact ? HALVES : undefined, children: g.entries.map((entry) => (_jsx(EntryItem, { entry: entry, compact: g.compact }, entry.title))) })] }, g.group)))) : (_jsxs(_Fragment, { children: [lead ? (_jsx("ol", { children: _jsx(EntryItem, { entry: lead }) })) : null, _jsx("ol", { className: compact ? HALVES : undefined, children: (entries ?? []).map((entry) => (_jsx(EntryItem, { entry: entry, compact: compact }, entry.title))) })] }))] }));
}
//# sourceMappingURL=EntryList.js.map