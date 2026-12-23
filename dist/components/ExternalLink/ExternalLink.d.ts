import type { AnchorHTMLAttributes, ReactNode } from "react";
export type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> & {
    children: ReactNode;
    className?: string;
};
export declare function ExternalLink({ children, href, className, ...props }: ExternalLinkProps): import("react").JSX.Element;
//# sourceMappingURL=ExternalLink.d.ts.map