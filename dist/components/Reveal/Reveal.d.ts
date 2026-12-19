import type { ReactNode } from "react";
export type RevealProps = {
    /** Element to render (defaults to `div`). */
    as?: "div" | "span" | "h1" | "h2" | "h3" | "p" | "li";
    /** Optional motion variants (defaults to `revealRow`). */
    variants?: unknown;
    className?: string;
    /** Set to false to skip the enter/reveal entirely (static). */
    reveal?: boolean;
    children: ReactNode;
};
/**
 * Generic motion wrapper: renders a `motion` element with reveal-on-scroll
 * (450ms, ease-out), honouring prefers-reduced-motion and print.
 * Owned by design-system — sites never import `motion` directly.
 */
export declare function Reveal({ as, variants, className, reveal, children, }: RevealProps): import("react").JSX.Element;
//# sourceMappingURL=Reveal.d.ts.map