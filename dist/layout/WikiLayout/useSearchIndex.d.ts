export type SearchIndexEntry = {
    type: string;
    name?: string;
    title?: string;
    path: string;
    plugin?: string;
};
export declare function useSearchIndex(basePath: () => string): {
    entries: SearchIndexEntry[] | null;
    isLoading: boolean;
    failed: boolean;
    load: () => void;
};
//# sourceMappingURL=useSearchIndex.d.ts.map