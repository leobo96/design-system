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
  load: () => void;
} {
  const [entries, setEntries] = useState<SearchIndexEntry[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(() => {
    if (entries !== null || isLoading) return;
    setIsLoading(true);
    fetch(`${basePath()}/search-index.json`)
      .then((r) => r.json())
      .then((data: SearchIndexEntry[]) => {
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
