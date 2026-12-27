import type { ReactNode } from "react";
export type ProfileLink = {
    label: string;
    href: string;
    icon?: ReactNode;
};
export type ProfileLinksProps = {
    /** Accessible name of the nav. */
    label: string;
    links: readonly ProfileLink[];
    /** `column` in a rail, where a collapsed rail keeps only the icons. */
    direction?: "row" | "column";
};
export declare function ProfileLinks({ label, links, direction }: ProfileLinksProps): import("react").JSX.Element;
//# sourceMappingURL=ProfileLinks.d.ts.map