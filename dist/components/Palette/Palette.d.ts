export type Lang = 'en' | 'it';
export type PaletteProps = {
    lang: Lang;
    basePath: () => string;
    t: (lang: Lang) => Record<string, string>;
    searchEntries: (entries: any[], query: string, limit?: number) => any[];
    suggestions: string[];
    openEvent: string;
};
export declare function Palette({ lang, basePath, t, searchEntries, suggestions, openEvent }: PaletteProps): import("react").JSX.Element;
//# sourceMappingURL=Palette.d.ts.map