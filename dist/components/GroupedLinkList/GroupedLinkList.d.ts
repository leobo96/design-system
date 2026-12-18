import type { ReactNode } from "react";
import { type Role } from "../Typography/Typography";
export type GroupedLinkListItem = {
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
    /** Extra classes on the meta span. */
    metaClassName?: string;
};
export type GroupedLinkListGroup = {
    id: string;
    title: string;
    items: GroupedLinkListItem[];
};
export declare function GroupedLinkList({ groups, items, variant, className, titlePreset, titleClassName, descriptionClassName, metaClassName, }: {
    groups?: GroupedLinkListGroup[];
    items?: GroupedLinkListItem[];
    variant?: "default" | "card" | "tight";
    className?: string;
    titlePreset?: Role;
    titleClassName?: string;
    descriptionClassName?: string;
    metaClassName?: string;
}): import("react").JSX.Element;
//# sourceMappingURL=GroupedLinkList.d.ts.map