import { jsx as _jsx } from "react/jsx-runtime";
// Container for the search palette: owns data fetching via useSearchIndex
// and the open/close lifecycle, then delegates rendering to presentational
// Palette. No UI markup lives here.
import { useCallback, useState } from 'react';
import { useSearchIndex } from './useSearchIndex.js';
import { Palette } from './Palette.js';
// Container: data concern (fetching search index) + open/close lifecycle.
// Presentational concern delegated to Palette.
export function PaletteContainer({ lang, basePath, t, searchEntries, suggestions, openEvent, }) {
    const { entries, failed, load } = useSearchIndex(basePath);
    const [isOpen, setIsOpen] = useState(false);
    const onOpen = useCallback(() => {
        if (!entries)
            load();
        setIsOpen(true);
    }, [entries, load]);
    const paletteProps = {
        lang,
        basePath,
        t,
        entries,
        failed,
        onRetry: load,
        searchEntries,
        suggestions,
        openEvent,
        onOpen,
    };
    return _jsx(Palette, { ...paletteProps });
}
//# sourceMappingURL=PaletteContainer.js.map