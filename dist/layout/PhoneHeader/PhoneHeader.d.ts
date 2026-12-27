import { type ReactNode } from "react";
import { type LanguageSwitchProps } from "../../components/LanguageSwitch/LanguageSwitch";
import { type ThemeToggleProps } from "../../components/ThemeToggle/ThemeToggle";
export type MenuItem = {
    label: string;
    href: string;
    current?: boolean;
    onClick?: () => void;
    sections?: MenuGroup[];
};
export type MenuGroup = {
    id: string;
    title?: string;
    items: MenuItem[];
};
export type PhoneMenu = {
    /** Accessible name of the menu button. */
    label: string;
    closeLabel: string;
    /** Accessible name of the nav inside the menu. */
    navLabel: string;
    groups: MenuGroup[];
    themeRowLabel?: string;
    languageRowLabel?: string;
    /** Under the links: profile links, a source link. */
    footer?: ReactNode;
};
export type PhoneHeaderProps = {
    brand: ReactNode;
    theme?: ThemeToggleProps;
    search?: {
        label: string;
        onClick: () => void;
    };
    language?: LanguageSwitchProps;
    menu: PhoneMenu;
};
export declare function PhoneHeader({ brand, theme, search, language, menu }: PhoneHeaderProps): import("react").JSX.Element;
//# sourceMappingURL=PhoneHeader.d.ts.map