import type { ReactNode } from "react";
export type LinkItem = {
    href: string;
    label: ReactNode | string;
    description?: ReactNode | string;
    meta?: ReactNode | string;
    /** Extra classes on the <li>. */
    className?: string;
    /** Extra classes on the <a>. */
    aClassName?: string;
    /** Extra classes on the title span. */
    titleClassName?: string;
    /** Extra classes on the description span. */
    descriptionClassName?: string;
    /** Extra classes on the meta span. */
    metaClassName?: string;
};
/**
 * Link list: a vertical list of link rows.
 *
 * Each item renders as `<li><a>...</a></li>` inside a `<ul>`.
 * Use `variant` to control density: `default` (gap-4), `card` (gap-8 + padded),
 * or `tight` (gap-2).
 */
export declare function LinkList({ items, variant, className, }: {
    items: LinkItem[];
    variant?: "default" | "card" | "tight";
    className?: string;
}): import("react").JSX.Element;
//# sourceMappingURL=LinkList.d.ts.map