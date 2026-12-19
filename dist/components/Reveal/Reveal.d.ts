import type { ReactNode } from "react";
export type RevealProps = {
    /** Element to render (defaults to `div`). */
    as?: "div" | "span" | "h1" | "h2" | "h3" | "p";
    /** Motion variants (e.g. `heroContainer` / `heroChild`). */
    variants?: unknown;
    /** Initial motion state (defaults to `"hidden"`). */
    initial?: string;
    /** Target motion state (defaults to `"visible"`). */
    animate?: string;
    className?: string;
    children: ReactNode;
};
/**
 * Generic motion wrapper: renders a `motion` element whose entrance is owned
 * by design-system. Honours `prefers-reduced-motion` and print (renders
 * static, no enter animation). Sites never import `motion` directly.
 */
export declare function Reveal({ as, variants, initial, animate, className, children, }: RevealProps): import("react").JSX.Element;
//# sourceMappingURL=Reveal.d.ts.map