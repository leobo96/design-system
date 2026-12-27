import type { ReactNode } from "react";
import { type SiteLabels } from "./types";
import { type RailLabels } from "../Rail/Rail";
import { type LanguageSwitchProps } from "../../components/LanguageSwitch/LanguageSwitch";
import { type ProfileLink } from "../../components/ProfileLinks/ProfileLinks";
export type SiteLayoutProps = {
    children: ReactNode;
    /** Extra elements rendered inside <head> (e.g. router HeadContent). */
    headExtra?: ReactNode;
    /** Elements rendered inside <body> after children (e.g. router Scripts). */
    bodyScripts?: ReactNode;
    /** Inline theme boot script (runs before first paint). */
    themeScript?: string;
    navItems: readonly {
        id: string;
        label: string;
    }[];
    /** Profile links: rail, menu and footer. Give each an icon for the collapsed rail. */
    aboutLinks: readonly ProfileLink[];
    signature: {
        mark: string;
        note: string;
    };
    footerColophon: string;
    theme: "light" | "dark";
    toggleTheme: () => void;
    activeId: string;
    handleNavigate: (id: string) => void;
    /** Document language. Default "en". */
    lang?: string;
    language?: LanguageSwitchProps;
    labels?: Partial<SiteLabels>;
    railLabels?: Partial<RailLabels>;
};
/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts, then the header, <main>, the footer and the rail.
 */
export declare function SiteLayout({ children, headExtra, bodyScripts, themeScript, navItems, aboutLinks, signature, footerColophon, theme, toggleTheme, activeId, handleNavigate, lang, language, labels, railLabels, }: SiteLayoutProps): import("react").JSX.Element;
//# sourceMappingURL=SiteLayout.d.ts.map