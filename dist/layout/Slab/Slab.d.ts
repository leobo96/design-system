import type { ReactNode } from "react";
export type SlabProps = {
    children: ReactNode;
    /** Semantic element; "div" by default. */
    as?: "div" | "section" | "header" | "aside";
    id?: string;
    "aria-labelledby"?: string;
};
/**
 * The dark chapter: a Carbone surface for the story and the code. It sets
 * `data-theme="dark"` inside itself, so every token inside takes its dark value
 * and no component needs an on-dark variant. It paints no padding and no
 * width: the caller lays out inside it.
 */
export declare function Slab({ children, as, ...props }: SlabProps): import("react").JSX.Element;
//# sourceMappingURL=Slab.d.ts.map