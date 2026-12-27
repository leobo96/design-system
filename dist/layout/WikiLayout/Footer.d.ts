export type Lang = 'en' | 'it';
export type FooterProps = {
    lang: Lang;
    t: (lang: Lang) => Record<string, string>;
    siteName: string;
    sourceUrl: string;
    /** Inside a `LandingFrame`, whose column already sets the edges. */
    flush?: boolean;
};
export declare function Footer({ lang, t, siteName, sourceUrl, flush }: FooterProps): import("react").JSX.Element;
//# sourceMappingURL=Footer.d.ts.map