import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Typography } from "../Typography/Typography.js";
import { Button } from "../Button/Button.js";
/**
 * Command line with a copy-to-clipboard button. The command renders in a
 * monospace box on a card surface; the button flips to "copied" for 1.4s
 * after a successful write. All look comes from theme.css tokens.
 */
export function InstallCommand({ command, copiedLabel = "copied", copyLabel = "copy", }) {
    const [copied, setCopied] = useState(false);
    return (_jsxs("div", { className: "flex items-center gap-12 overflow-x-auto border border-border-subtle bg-surface-card px-16 py-12", children: [_jsx("span", { className: "text-small tracking-40", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", as: "span", "aria-hidden": "true", children: "$" }) }), _jsx("span", { className: "whitespace-nowrap text-regular", children: _jsx(Typography, { preset: "regular", fontVariant: "mono", as: "code", children: command }) }), _jsx("div", { className: "ml-auto shrink-0", children: _jsx(Button, { "aria-live": "polite", onClick: async () => {
                        try {
                            await navigator.clipboard.writeText(command);
                            setCopied(true);
                            setTimeout(() => setCopied(false), 1400);
                        }
                        catch { }
                    }, children: copied ? copiedLabel : copyLabel }) })] }));
}
//# sourceMappingURL=InstallCommand.js.map