export type Lang = 'en' | 'it';
export type PaletteProps = {
    lang: Lang;
    basePath: () => string;
    t: (lang: Lang) => Record<string, string>;
    entries: any[] | null;
    /** The index did not load. */
    failed?: boolean;
    onRetry?: () => void;
    searchEntries: (entries: any[], query: string, limit?: number) => any[];
    suggestions: string[];
    openEvent: string;
    onOpen: () => void;
};
export declare function Palette({ lang, basePath, t, entries, failed, onRetry, searchEntries, suggestions, openEvent, onOpen, }: PaletteProps): import("react").JSX.Element;
//# sourceMappingURL=Palette.d.ts.map