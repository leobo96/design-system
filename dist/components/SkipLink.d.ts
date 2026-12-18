import type { ReactNode } from "react";
export type SkipLinkProps = {
    children?: ReactNode;
    /** Target id to skip to. Defaults to "main". */
    to?: string;
    /** Extra classes merged onto the link. */
    className?: string;
};
export declare function SkipLink({ children, to, className }: SkipLinkProps): import("react").JSX.Element;
//# sourceMappingURL=SkipLink.d.ts.map