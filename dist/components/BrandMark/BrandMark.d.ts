import type { ReactNode } from "react";
export type BrandMarkProps = {
    /** The wordmark: "LB", or a name with its own mark. */
    mark: ReactNode;
    href: string;
    /** Accessible name when the mark alone says too little. */
    label?: string;
    /** The magenta line under the mark. */
    underline?: boolean;
    onClick?: () => void;
};
export declare function BrandMark({ mark, href, label, underline, onClick }: BrandMarkProps): import("react").JSX.Element;
//# sourceMappingURL=BrandMark.d.ts.map