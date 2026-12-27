import { useEffect, useRef } from 'react';
/** Moves focus to `#page-title` after a client-side navigation only: on first
 * load the skip link and the header stay first in the tab order. */
export function useTitleFocus(pathname) {
    const shown = useRef(pathname);
    useEffect(() => {
        if (shown.current === pathname)
            return;
        shown.current = pathname;
        document.getElementById('page-title')?.focus({ preventScroll: false });
    }, [pathname]);
}
//# sourceMappingURL=useTitleFocus.js.map