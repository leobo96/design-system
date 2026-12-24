// Query hook: fetches and caches the wiki search index.
// Data concern only — no UI state, no rendering.
import { useCallback, useState } from "react";

export type SearchIndexEntry = {
  type: string;
  name?: string;
  title?: string;
  path: string;
  plugin?: string;
};

export function useSearchIndex(basePath: () => string): {
  entries: SearchIndexEntry[] | null;
  isLoading: boolean;
  failed: boolean;
  load: () => void;
} {
  const [entries, setEntries] = useState<SearchIndexEntry[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    if (entries !== null || isLoading) return;
    setIsLoading(true);
    setFailed(false);
    fetch(`${basePath()}/search-index.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`search index ${r.status}`);
        return r.json();
      })
      .then((data: SearchIndexEntry[]) => {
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
