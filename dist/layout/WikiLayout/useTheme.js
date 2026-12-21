import { useEffect, useState } from 'react';
// Resolves the shared theme's dark: variant follows [data-theme=\"dark\"] only,
// so Auto is resolved here from the OS preference.
function applyChoice(choice) {
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = choice === 'auto' ? (dark ? 'dark' : 'light') : choice;
}
// storageKey defaults to 'wiki-theme' for backwards compatibility with the wiki.
export function useTheme({ storageKey = 'wiki-theme' } = {}) {
    const [theme, setTheme] = useState('light');
    useEffect(() => {
        try {
            const v = localStorage.getItem(storageKey);
            if (v === 'light' || v === 'dark')
                setTheme(v);
        }
        catch { }
        applyChoice(theme);
    }, [theme, storageKey]);
    const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));
    return { theme, toggleTheme };
}
//# sourceMappingURL=useTheme.js.map