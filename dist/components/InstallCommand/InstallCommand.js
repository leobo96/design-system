import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useRef, useState } from "react";
import { Typography } from "../Typography/Typography.js";
import { Button } from "../Button/Button.js";
/**
 * Command line with a copy-to-clipboard button. The command renders in a
 * monospace box on a card surface; the button flips to "copied" for 1.4s
 * after a successful write. All look comes from theme.css tokens.
 */
export function InstallCommand({ command, copiedLabel = "copied", copyLabel = "copy", failedLabel = "Copy failed. Select the command and copy it.", prompt = "$", }) {
    const [copied, setCopied] = useState(false);
    const [failed, setFailed] = useState(false);
    const code = useRef(null);
    return (_jsxs("div", { children: [_jsx("div", { className: "overflow-x-auto rounded-8 bg-surface-dark print:bg-transparent", children: _jsxs("div", { "data-theme": "dark", className: "flex items-center gap-12 rounded-8 border border-border-subtle px-16 py-12 text-text-primary", children: [_jsxs("div", { className: "flex min-w-0 items-baseline gap-12", children: [prompt ? (_jsx(Typography, { preset: "small", as: "span", "aria-hidden": "true", children: prompt })) : null, _jsx("span", { ref: code, className: "min-w-0 text-regular", children: _jsx(Typography, { preset: "regular", fontVariant: "mono", as: "code", children: command.split(" ").map((word, i) => (_jsxs(Fragment, { children: [i > 0 ? " " : null, _jsx("span", { className: word.startsWith("-") ? "whitespace-nowrap" : "inline-block max-w-full wrap-anywhere", children: word })] }, i))) }) })] }), _jsx("div", { className: "ml-auto shrink-0", children: _jsx(Button, { "aria-live": "polite", "data-copied": copied ? "" : undefined, onClick: async () => {
                                    try {
                                        await navigator.clipboard.writeText(command);
                                        setFailed(false);
                                        setCopied(true);
                                        setTimeout(() => setCopied(false), 1400);
                                    }
                                    catch {
                                        setFailed(true);
                                        if (code.current)
                                            window.getSelection()?.selectAllChildren(code.current);
                                    }
                                }, children: _jsxs("span", { className: "grid", children: [_jsx("span", { className: `col-start-1 row-start-1 ${copied ? "invisible" : ""}`, children: copyLabel }), _jsxs("span", { className: `col-start-1 row-start-1 ${copied ? "" : "invisible"}`, children: [copiedLabel, " ", _jsx("span", { "aria-hidden": "true", children: "\u2713" })] })] }) }) })] }) }), _jsx("div", { "aria-live": "polite", children: failed ? _jsx("div", { className: "pt-8", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "p", children: failedLabel }) }) : null })] }));
}
//# sourceMappingURL=InstallCommand.js.map