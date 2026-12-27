export type NavListItem = {
    label: string;
    href: string;
    current?: boolean;
    onClick?: () => void;
};
export type NavListProps = {
    /** Accessible name of the nav. */
    label: string;
    items: NavListItem[];
};
/** The rail's short list of sections or pages; the current one is filled. */
export declare function NavList({ label, items }: NavListProps): import("react").JSX.Element;
//# sourceMappingURL=NavList.d.ts.map