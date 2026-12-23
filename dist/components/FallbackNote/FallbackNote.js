import { jsx as _jsx } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
/**
 * Fallback note: italic control-label text with a left accent border.
 * Used for translated-content fallbacks and similar notes.
 */
export function FallbackNote({ text }) {
    return (_jsx("div", { className: "border-l-2 border-accent-text-small px-12 py-8", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", children: text }) }));
}
//# sourceMappingURL=FallbackNote.js.map