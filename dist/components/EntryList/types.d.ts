import type { SectionRhythm } from "../../layout/Section/Section";
export type Segment = {
    text: string;
    href?: string;
};
export type Logo = {
    src: string;
    alt: string;
    width: number;
    height: number;
    colour?: boolean;
} | "asterisk";
export type Entry = {
    title: string;
    /** Role line under the title, for a real but unlinked entry. */
    meta?: string;
    href: string | null;
    /** Real-material proof image shown inside the entry beside its text. */
    image?: {
        src: string;
        alt: string;
        caption: string;
        width: number;
        height: number;
    };
    /** Product logo lockup in the entry head. Third-party marks render
        monochrome; `colour` is only for the family mark. `asterisk` is the
        text-only lockup. */
    logo?: Logo;
    teaser: Segment[];
};
export type EntryGroup = {
    group: string;
    /** One intro line under the group heading (segments, may link). */
    intro?: Segment[];
    /** Compact two-column rows instead of the full ledger. */
    compact?: boolean;
    /** Full-ledger entry above the compact rows. */
    lead?: Entry;
    entries: Entry[];
};
export type EntryListProps = {
    id: string;
    heading: string;
    intro?: string;
    entries?: Entry[];
    compact?: boolean;
    rhythm?: SectionRhythm | undefined;
    lead?: Entry;
    groups?: EntryGroup[];
};
export type EntryItemProps = {
    entry: Entry;
    compact?: boolean;
};
export type EntryTitleProps = {
    entry: Entry;
    compact?: boolean;
    linked?: boolean;
};
//# sourceMappingURL=types.d.ts.map