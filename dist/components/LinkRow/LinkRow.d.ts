import type { ReactNode } from "react";
import { type Role } from "../Typography/Typography";
type LinkRowProps = {
    href: string;
    title: ReactNode;
    description?: ReactNode;
    meta?: ReactNode;
    /** Extra classes on the link container. */
    className?: string;
    /** Typography role for the title. Replaces titleClassName for type; layout
       classes still belong on titleClassName. */
    titlePreset?: Role;
    /** Extra classes on the title span (layout only — typography goes via titlePreset). */
    titleClassName?: string;
    /** Extra classes on the description span. */
    descriptionClassName?: string;
    /** Extra classes on the meta span. */
    metaClassName?: string;
    /** Phone layout: row on small viewports. Default true. */
    phone?: boolean;
};
export declare function LinkRow({ href, title, description, meta, className, titlePreset, titleClassName, descriptionClassName, metaClassName, phone, }: LinkRowProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=LinkRow.d.ts.map