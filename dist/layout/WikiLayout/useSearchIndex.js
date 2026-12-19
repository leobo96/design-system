// Query hook: fetches and caches the wiki search index.
// Data concern only — no UI state, no rendering.
import { useCallback, useState } from "react";
export function useSearchIndex(basePath) {
    const [entries, setEntries] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const load = useCallback(() => {
        if (entries !== null || isLoading)
            return;
        setIsLoading(true);
        fetch(`${basePath()}/search-index.json`)
            .then((r) => r.json())
            .then((data) => {
            setEntries(data);
            setIsLoading(false);
        })
            .catch(() => {
            setEntries([]);
            setIsLoading(false);
        });
    }, [basePath, entries, isLoading]);
    return { entries, isLoading, load };
}
//# sourceMappingURL=useSearchIndex.js.map