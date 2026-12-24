// Layout: the document shell shared by all sites.
// Renders <html><head><body> and owns the theme attribute. Each site passes
// its own <head> extras (meta tags, HeadContent, theme boot script) and
// <body> chrome (skip link, header, palette, footer, Scripts) as props.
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
export function Layout({
  lang = "en",
  headExtra,
  bodyChrome,
  bodyScripts,
  children,
}: LayoutProps) {
  return (
    // The theme boot script edits <html> (theme, "js" class) before React loads.
    <html lang={lang} data-theme="light" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {headExtra}
      </head>
      <body>
        {bodyChrome}
        {children}
        {bodyScripts}
      </body>
    </html>
  );
}
