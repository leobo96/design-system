import { type ReactNode } from "react";
export type RailProps = {
    expanded: boolean;
    onToggle: () => void;
    /** Sits beside the collapse toggle. */
    head: ReactNode;
    /** Collapsible body: hidden and inert when the rail is collapsed. */
    children: ReactNode;
    /** Bottom block, below the overflow cue. */
    foot: ReactNode;
    /** Element inside the rail that takes focus after "Show more". */
    endFocusSelector: string;
};
export declare function Rail({ expanded, onToggle, head, children, foot, endFocusSelector, }: RailProps): import("react").JSX.Element;
//# sourceMappingURL=Rail.d.ts.map