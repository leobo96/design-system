import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { cx, tv } from "tailwind-variants/lite";
const milanTime = tv({
    variants: {
        place: {
            rail: "block",
            footer: "",
        },
    },
});
const clockLabel = tv({
    variants: {
        place: {
            rail: "font-mono text-13 text-text-secondary",
            footer: "font-mono text-13 text-text-secondary",
        },
    },
});
const clockTime = tv({
    variants: {
        place: {
            rail: "font-mono text-text-primary",
            footer: "font-mono text-text-primary",
        },
    },
});
/**
 * Live Europe/Rome clock (rail foot, footer colophon). Starts only after
 * hydration — no-JS fallback is "--:--", never a stale time.
 */
export function MilanTime({ place }) {
    const [time, setTime] = useState(null);
    useEffect(() => {
        const format = () => new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: "Europe/Rome",
        }).format(new Date());
        setTime(format());
        const id = window.setInterval(() => setTime(format()), 30_000);
        return () => window.clearInterval(id);
    }, []);
    return (_jsxs("span", { className: cx(milanTime({ place })), "aria-label": time ? `Milan, ${time}` : undefined, children: [_jsx("span", { className: clockLabel({ place }), children: "Milan\u00A0" }), _jsx("span", { className: clockTime({ place }), children: time ?? "--:--" })] }));
}
//# sourceMappingURL=MilanTime.js.map