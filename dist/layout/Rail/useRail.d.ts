/** localStorage key; a pre-paint boot script must read the same one. */
export declare const RAIL_STORAGE_KEY = "leo-rail";
/**
 * Rail collapse state (desktop). Expanded is the default — without JS the
 * rail is fully visible and no toggle renders. The choice persists in
 * localStorage; the consumer's inline <head> boot script applies a stored
 * collapse before first paint (data-rail on <html>), and this hook only
 * syncs React state with what the script already applied.
 */
export declare function useRail(): {
    railExpanded: boolean;
    toggleRail: () => void;
};
//# sourceMappingURL=useRail.d.ts.map