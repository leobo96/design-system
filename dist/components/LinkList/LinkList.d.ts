import type { ReactNode } from "react";
import { type Role } from "../Typography/Typography";
export type LinkItem = {
    href: string;
    label: ReactNode | string;
    description?: ReactNode | string;
    meta?: ReactNode | string;
    /** Extra classes on the <li>. */
    className?: string;
    /** Extra classes on the <a>. */
    aClassName?: string;
    /** Typography role for the title. Replaces titleClassName for type; layout
       classes still belong on titleClassName. */
    titlePreset?: Role;
    /** Extra classes on the title span (layout only — typography goes via titlePreset). */
    titleClassName?: string;
    /** Extra classes on the description span. */
    descriptionClassName?: string;
    /** Typography role for the meta. If metaPreset is provided, meta text is rendered via Typography with font-mono variant. */
    metaPreset?: Role;
};
/**
 * Link list: a vertical list of link rows.
 *
 * Each item renders as `<li><a>...</a></li>` inside a `<ul>`.
 * Use `variant` to control density: `default` (gap-4), `card` (gap-8 + padded),
 * `tight` (gap-2), or `stacked` (description under the title at every width).
 */
export declare function LinkList({ items, variant, }: {
    items: LinkItem[];
    variant?: "default" | "card" | "tight" | "stacked";
}): import("react").JSX.Element;
//# sourceMappingURL=LinkList.d.ts.map