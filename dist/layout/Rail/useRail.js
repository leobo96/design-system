import { useCallback, useEffect, useRef, useState } from "react";
/** localStorage key; a pre-paint boot script must read the same one. */
export const RAIL_STORAGE_KEY = "leo-rail";
/**
 * Rail collapse state (desktop). Expanded is the default — without JS the
 * rail is fully visible and no toggle renders. The choice persists in
 * localStorage; the consumer's inline <head> boot script applies a stored
 * collapse before first paint (data-rail on <html>), and this hook only
 * syncs React state with what the script already applied.
 */
export function useRail() {
    const [railExpanded, setRailExpanded] = useState(true);
    const syncedRef = useRef(false);
    useEffect(() => {
        let stored = null;
        try {
            stored = window.localStorage.getItem(RAIL_STORAGE_KEY);
        }
        catch {
            stored = null;
        }
        if (stored === "collapsed") {
            setRailExpanded(false);
        }
    }, []);
    useEffect(() => {
        // First run: the boot script already applied the stored state, and
        // writing the initial "expanded" here would overwrite it.
        if (!syncedRef.current) {
            syncedRef.current = true;
            return;
        }
        document.documentElement.setAttribute("data-rail", railExpanded ? "expanded" : "collapsed");
        try {
            window.localStorage.setItem(RAIL_STORAGE_KEY, railExpanded ? "expanded" : "collapsed");
        }
        catch {
            // Storage unavailable (private mode): the state still applies.
        }
    }, [railExpanded]);
    const toggleRail = useCallback(() => {
        setRailExpanded((e) => !e);
    }, []);
    return { railExpanded, toggleRail };
}
//# sourceMappingURL=useRail.js.map