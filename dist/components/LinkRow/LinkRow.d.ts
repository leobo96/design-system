import type { ReactNode } from "react";
type LinkRowProps = {
    href: string;
    title: ReactNode;
    description?: ReactNode;
    meta?: ReactNode;
    /** Extra classes on the link container. */
    className?: string;
    /** Extra classes on the title span. */
    titleClassName?: string;
    /** Extra classes on the description span. */
    descriptionClassName?: string;
    /** Extra classes on the meta span. */
    metaClassName?: string;
    /** Phone layout: row on small viewports. Default true. */
    phone?: boolean;
};
export declare function LinkRow({ href, title, description, meta, className, titleClassName, descriptionClassName, metaClassName, phone, }: LinkRowProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=LinkRow.d.ts.map