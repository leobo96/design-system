export type SidebarItem = {
    label: string;
    href: string;
    mono?: boolean;
    sections?: SidebarGroup[];
};
export type SidebarGroup = {
    id: string;
    title: string;
    items: SidebarItem[];
};
/**
 * Docs navigation: every group open under its heading, as docs sidebars do. A
 * row may carry `sections`, shown under it. `label`, titles and item labels
 * come in already translated; hrefs already resolved. `current` is the href of
 * the current page.
 */
export declare function Sidebar({ label, groups, current, }: {
    label: string;
    groups: SidebarGroup[];
    current: string;
}): import("react").JSX.Element;
//# sourceMappingURL=Sidebar.d.ts.map