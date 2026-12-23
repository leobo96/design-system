export type Theme = 'light' | 'dark';
export declare function useTheme({ storageKey }?: {
    storageKey?: string;
}): {
    readonly theme: Theme;
    readonly toggleTheme: () => void;
};
//# sourceMappingURL=useTheme.d.ts.map