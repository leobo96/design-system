// Query hook: fetches and caches the wiki search index.
// Data concern only — no UI state, no rendering.
import { useCallback, useState } from "react";
export function useSearchIndex(basePath) {
    const [entries, setEntries] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [failed, setFailed] = useState(false);
    const load = useCallback(() => {
        if (entries !== null || isLoading)
            return;
        setIsLoading(true);
        setFailed(false);
        fetch(`${basePath()}/search-index.json`)
            .then((r) => {
            if (!r.ok)
                throw new Error(`search index ${r.status}`);
            return r.json();
        })
            .then((data) => {
            setEntries(data);
            setIsLoading(false);
        })
            .catch(() => {
            setFailed(true);
            setIsLoading(false);
        });
    }, [basePath, entries, isLoading]);
    return { entries, isLoading, failed, load };
}
//# sourceMappingURL=useSearchIndex.js.map