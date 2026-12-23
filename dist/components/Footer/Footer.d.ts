import { type ReactNode } from 'react';
export type Lang = 'en' | 'it';
export type FooterProps = {
    lang: Lang;
    t: (lang: Lang) => Record<string, string>;
    Ast: () => ReactNode;
    siteName: string;
    sourceUrl: string;
};
export declare function Footer({ lang, t, Ast, siteName, sourceUrl }: FooterProps): import("react").JSX.Element;
//# sourceMappingURL=Footer.d.ts.map