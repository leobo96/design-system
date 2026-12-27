import { type ReactNode } from "react";
export type LanguageOption = {
    /** Language code, used for `lang`, `hrefLang` and the default flag (en, it). */
    code: string;
    /** The language's own name. */
    label: string;
    href?: string;
    flag?: ReactNode;
};
export type LanguageSwitchProps = {
    /** Accessible name of the button, e.g. "Language: English". */
    label: string;
    /** Code of the language on screen. */
    current: string;
    options: LanguageOption[];
    /** Called on a pick, with or without an `href`. */
    onSelect?: (code: string) => void;
};
export declare function LanguageSwitch({ label, current, options, onSelect }: LanguageSwitchProps): import("react").JSX.Element;
//# sourceMappingURL=LanguageSwitch.d.ts.map