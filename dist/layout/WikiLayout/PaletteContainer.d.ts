import { type PaletteProps } from './Palette';
export type Lang = 'en' | 'it';
export type PaletteContainerProps = {
    lang: Lang;
    basePath: () => string;
    t: (lang: Lang) => Record<string, string>;
    searchEntries: (entries: any[], query: string, limit?: number) => any[];
    resultIcon?: PaletteProps['resultIcon'];
    openEvent: string;
};
export declare function PaletteContainer({ lang, basePath, t, searchEntries, resultIcon, openEvent, }: PaletteContainerProps): import("react").JSX.Element;
//# sourceMappingURL=PaletteContainer.d.ts.map