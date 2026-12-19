import type { ReactNode } from "react";
export type LayoutProps = {
    /** Document language. Defaults to "en". */
    lang?: string;
    /** Extra elements rendered inside <head> (meta tags, HeadContent, theme boot script). */
    headExtra?: ReactNode;
    /** Elements rendered inside <body> before children (SkipLink, Header, Palette, ...). */
    bodyChrome?: ReactNode;
    /** Elements rendered inside <body> after children, before Scripts (Scripts, ...). */
    bodyScripts?: ReactNode;
    children: ReactNode;
};
/**
 * Document shell: <html><head><body>. Sites pass their site-specific head
 * elements and body chrome as props; Layout owns only the shared skeleton.
 */
export declare function Layout({ lang, headExtra, bodyChrome, bodyScripts, children, }: LayoutProps): import("react").JSX.Element;
//# sourceMappingURL=Layout.d.ts.map