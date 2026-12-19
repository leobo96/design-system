import type { AnchorHTMLAttributes, ReactNode } from "react";
export type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel" | "className"> & {
    children: ReactNode;
};
/**
 * External link: opens in a new tab with safety attributes applied.
 */
export declare function ExternalLink({ children, ...props }: ExternalLinkProps): import("react").JSX.Element;
//# sourceMappingURL=ExternalLink.d.ts.map