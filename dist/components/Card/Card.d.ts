import type { ReactNode } from "react";
export type CardLink = {
    label: string;
    href: string;
    external?: boolean;
};
export type CardProps = {
    title: ReactNode;
    href?: string;
    /** Opens in a new tab and marks the title with ↗. */
    external?: boolean;
    variant?: "outlined" | "flat";
    /** A 24px glyph or logo, decorative. */
    icon?: ReactNode;
    /** One line of description. */
    line?: ReactNode;
    /** Mono note at the foot: a plugin, a count, a degree. */
    meta?: ReactNode;
    /** Accent mono label above the meta, e.g. "start here". */
    tag?: ReactNode;
    links?: CardLink[];
    /** `mono` for identifiers, `italic` for note titles, `large` for projects. */
    titleStyle?: "default" | "mono" | "italic" | "large";
    /** Heading level, when the grid's cards are headings. Default "p". */
    titleAs?: "p" | "h2" | "h3";
};
export declare function Card({ title, href, external, variant, icon, line, meta, tag, links, titleStyle, titleAs, }: CardProps): import("react").JSX.Element;
//# sourceMappingURL=Card.d.ts.map