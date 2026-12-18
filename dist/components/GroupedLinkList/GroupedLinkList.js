import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import { LinkList } from "../LinkList";
import { IndexSection } from "../IndexSection";
export function GroupedLinkList({ groups, items, variant = "default", className, titlePreset, titleClassName = "phone:w-sidebar", descriptionClassName = "text-text-secondary", metaClassName = "font-mono text-13 text-text-secondary", }) {
    const apply = (item) => ({
        ...item,
        titlePreset: item.titlePreset ?? titlePreset,
        titleClassName: item.titleClassName ?? titleClassName,
        descriptionClassName: item.descriptionClassName ?? descriptionClassName,
        metaClassName: item.metaClassName ?? metaClassName,
    });
    const renderItems = (list) => (_jsx(LinkList, { items: list.map(apply), variant: variant, className: className }));
    if (groups) {
        return (_jsx(_Fragment, { children: groups.map((g) => (_jsx(IndexSection, { id: g.id, title: g.title, children: renderItems(g.items) }, g.id))) }));
    }
    return renderItems(items ?? []);
}
//# sourceMappingURL=GroupedLinkList.js.map