import { type ReactNode } from "react";
export type RailLabels = {
    aside: string;
    collapse: string;
    expand: string;
    collapseLong: string;
    expandLong: string;
    more: string;
    moreLong: string;
};
export type RailProps = {
    /** `right` (default) is the fixed rail of a landing page; `left` the docs column. */
    side?: "left" | "right";
    expanded?: boolean;
    /** Without it there is no collapse toggle. A left rail never has one. */
    onToggle?: () => void;
    labels?: Partial<RailLabels>;
    /** Sits beside the collapse toggle. */
    head: ReactNode;
    /** Collapsible body: hidden and inert when the rail is collapsed. */
    children: ReactNode;
    /** Bottom block, kept when collapsed: theme, language, profile links. */
    foot?: ReactNode;
    /** Element inside the rail that takes focus after "Show more". */
    endFocusSelector?: string;
};
export declare function Rail({ side, expanded, labels, onToggle, head, children, foot, endFocusSelector, }: RailProps): import("react").JSX.Element;
//# sourceMappingURL=Rail.d.ts.map