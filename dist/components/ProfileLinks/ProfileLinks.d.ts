import type { ReactNode } from "react";
export type ProfileLink = {
    label: string;
    short: string;
    href: string;
    icon: ReactNode;
};
export type ProfileLinksProps = {
    label: string;
    links: ProfileLink[];
};
export declare function ProfileLinks({ label, links }: ProfileLinksProps): import("react").JSX.Element;
//# sourceMappingURL=ProfileLinks.d.ts.map