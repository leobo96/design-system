import type { ReactNode } from "react";
import { type Role } from "../Typography/Typography";
export type GroupedLinkListItem = {
    href: string;
    label: ReactNode | string;
    description?: ReactNode | string;
    meta?: ReactNode | string;
    /** Typography role for the title. */
    titlePreset?: Role;
    /** Extra classes on the title span. */
    titleClassName?: string;
    /** Extra classes on the description span. */
    descriptionClassName?: string;
};
export type GroupedLinkListGroup = {
    id: string;
    title: string;
    items: GroupedLinkListItem[];
};
export declare function GroupedLinkList({ groups, items, variant, titlePreset, titleClassName, descriptionClassName, }: {
    groups?: GroupedLinkListGroup[];
    items?: GroupedLinkListItem[];
    variant?: "default" | "card" | "tight" | "stacked";
    titlePreset?: Role;
    titleClassName?: string;
    descriptionClassName?: string;
}): import("react").JSX.Element;
//# sourceMappingURL=GroupedLinkList.d.ts.map