import { type ProfileLink } from "../../components/ProfileLinks/ProfileLinks";
export type ColophonProps = {
    aboutLinks: readonly ProfileLink[];
    footerColophon: string;
    /** Accessible name of the links. */
    linksLabel?: string;
    city?: string;
};
export declare function Colophon({ aboutLinks, footerColophon, linksLabel, city }: ColophonProps): import("react").JSX.Element;
//# sourceMappingURL=Colophon.d.ts.map