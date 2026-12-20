import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { LinkList } from "../LinkList/LinkList";
import { IndexSection } from "../IndexSection/IndexSection";
export function GroupedLinkList({ groups, items, variant = "default", titlePreset, titleClassName = "phone:w-sidebar", descriptionClassName = "text-text-secondary", metaClassName = "font-mono text-13 text-text-secondary", }) {
    const apply = (item) => ({
        ...item,
        titlePreset: item.titlePreset ?? titlePreset,
        titleClassName: item.titleClassName ?? titleClassName,
        descriptionClassName: item.descriptionClassName ?? descriptionClassName,
        metaClassName: item.metaClassName ?? metaClassName,
    });
    const renderItems = (list) => (_jsx(LinkList, { items: list.map(apply), variant: variant }));
    if (groups) {
        return (_jsx(_Fragment, { children: groups.map((g) => (_jsx(IndexSection, { id: g.id, title: g.title, children: renderItems(g.items) }, g.id))) }));
    }
    return renderItems(items ?? []);
}
//# sourceMappingURL=GroupedLinkList.js.map