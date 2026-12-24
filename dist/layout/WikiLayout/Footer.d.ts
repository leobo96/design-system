export type Lang = 'en' | 'it';
export type FooterProps = {
    lang: Lang;
    t: (lang: Lang) => Record<string, string>;
    siteName: string;
    sourceUrl: string;
};
export declare function Footer({ lang, t, siteName, sourceUrl }: FooterProps): import("react").JSX.Element;
//# sourceMappingURL=Footer.d.ts.map