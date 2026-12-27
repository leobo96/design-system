export type TypeNavProps = {
    /** Accessible name of the nav. */
    label: string;
    items: {
        label: string;
        href: string;
        count?: number;
    }[];
};
/** Jump links to each typed section of a long page: two per row on a phone. */
export declare function TypeNav({ label, items }: TypeNavProps): import("react").JSX.Element;
//# sourceMappingURL=TypeNav.d.ts.map