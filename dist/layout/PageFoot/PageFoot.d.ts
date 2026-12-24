export type PageFootProps<T extends string = string> = {
    lang: T;
    t: (lang: T) => Record<string, string>;
    updated?: string | null;
    editHref?: string;
    tracked?: boolean;
};
export declare function PageFoot<T extends string = string>({ lang, t, updated, editHref, tracked }: PageFootProps<T>): import("react").JSX.Element | null;
//# sourceMappingURL=PageFoot.d.ts.map