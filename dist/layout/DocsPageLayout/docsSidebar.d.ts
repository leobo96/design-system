export type NavItem = {
    title: string;
    key?: string;
    href: string;
    mono?: boolean;
    sections?: NavGroup[];
};
export type NavGroup = {
    id: string;
    title: string;
    items: NavItem[];
};
export declare const labelOf: <T extends string>(t: (lang: T) => Record<string, string>, lang: T, item: NavItem) => string;
export declare const hrefFor: <T extends string>(basePath: () => string, lang: T, href: string) => string;
//# sourceMappingURL=docsSidebar.d.ts.map