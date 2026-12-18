import type { ReactNode } from "react";
export type DataItem = {
    /** Name/term — rendered as the label (left side in data-list, top in stacked). */
    label: ReactNode | string;
    /** Value/description — rendered as the description (right side in data-list, below in stacked). */
    value: ReactNode | string;
};
/**
 * Data list: a vertical list of name/value pairs.
 *
 * Each item renders as `<li><Typography label/><Typography value/></li>`.
 * Use `variant="compact"` for tighter spacing.
 */
export declare function DataList({ items, variant, className, }: {
    items: DataItem[];
    variant?: "default" | "compact";
    className?: string;
}): import("react").JSX.Element;
//# sourceMappingURL=DataList.d.ts.map