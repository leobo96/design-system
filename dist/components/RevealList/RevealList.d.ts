import type { ReactNode } from "react";
export type RevealListProps = {
    /** Underlying list element: `"ul"` (default) or `"ol"` for ordered lists. */
    as?: "ul" | "ol";
    children: ReactNode;
};
export type RevealListItemProps = {
    /** Look variant: `"default"` (plain), `"entry"` (ledger entry with hover), `"book"` (reading row). */
    variant?: "default" | "entry" | "book";
    /** Entry hover state: darkens the top border on hover/focus. */
    linked?: boolean;
    /** Compact entry: removes the top border on the 2nd item in a row. */
    compact?: boolean;
    /** Stack layout: item group with padding and last-column span. */
    stack?: boolean;
    children: ReactNode;
};
export type RevealListComponent = {
    (props: RevealListProps): ReactNode;
    Item: (props: RevealListItemProps) => ReactNode;
};
export declare const RevealList: RevealListComponent;
//# sourceMappingURL=RevealList.d.ts.map