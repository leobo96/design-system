import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { cx, tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography.js";
const milanTime = tv({
    variants: {
        place: {
            rail: "block",
            footer: "",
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
    return (_jsxs("span", { className: cx(milanTime({ place })), "aria-label": time ? `Milan, ${time}` : undefined, children: [_jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: "Milan\u00A0" }), _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: time ?? "--:--" })] }));
}
//# sourceMappingURL=MilanTime.js.map