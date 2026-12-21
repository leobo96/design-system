export type SidebarItem = {
    label: string;
    href: string;
    mono?: boolean;
};
export type SidebarGroup = {
    id: string;
    title: string;
    items: SidebarItem[];
};
/**
 * Grouped docs navigation. Each group is a <details>; the group holding the
 * current page (or a group of one item) starts open. `label`, group titles and
 * item labels come in already translated; hrefs already resolved. `current` is
 * the href of the current page.
 */
export declare function Sidebar({ label, groups, current, }: {
    label: string;
    groups: SidebarGroup[];
    current: string;
}): import("react").JSX.Element;
//# sourceMappingURL=Sidebar.d.ts.map