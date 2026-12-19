import type { ReactNode } from "react";
export type RevealListProps = {
    className?: string;
    children: ReactNode;
};
/**
 * Reveal list: a `<ul>` whose items reveal once when they scroll into view
 * (450ms, ease-out), honouring prefers-reduced-motion and print.
 * Items are rendered through `RevealList.Item`, which owns the `<motion.li>`.
 */
export declare function RevealList({ className, children }: RevealListProps): import("react").JSX.Element;
export declare namespace RevealList {
    export { RevealListItem as Item };
}
export type RevealListItemProps = {
    className?: string;
    children: ReactNode;
};
/**
 * Reveal list item: renders `<motion.li>` with the reveal motion. Owned by
 * `RevealList` — never extracted as a standalone `<li>` component.
 */
export declare function RevealListItem({ className, children, }: RevealListItemProps): import("react").JSX.Element;
//# sourceMappingURL=RevealList.d.ts.map