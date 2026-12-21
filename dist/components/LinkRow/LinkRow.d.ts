import type { ReactNode } from "react";
import { type Role } from "../Typography/Typography";
type LinkRowProps = {
    href: string;
    title: ReactNode;
    description?: ReactNode;
    meta?: ReactNode;
    /** Typography role for the title. Replaces titleClassName for type; layout
       classes still belong on titlePreset. */
    titlePreset?: Role;
    /** Extra classes on the description span. */
    descriptionClassName?: string;
    /** Phone layout: row on small viewports. Default true. */
    phone?: boolean;
};
export declare function LinkRow({ href, title, description, meta, titlePreset, descriptionClassName, phone, }: LinkRowProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=LinkRow.d.ts.map