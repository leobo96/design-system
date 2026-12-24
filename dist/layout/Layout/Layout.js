import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Document shell: <html><head><body>. Sites pass their site-specific head
 * elements and body chrome as props; Layout owns only the shared skeleton.
 */
export function Layout({ lang = "en", headExtra, bodyChrome, bodyScripts, children, }) {
    return (_jsxs("html", { lang: lang, "data-theme": "light", suppressHydrationWarning: true, children: [_jsxs("head", { children: [_jsx("meta", { charSet: "utf-8" }), _jsx("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }), headExtra] }), _jsxs("body", { children: [bodyChrome, children, bodyScripts] })] }));
}
//# sourceMappingURL=Layout.js.map