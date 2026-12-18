import type { ReactNode } from "react";
import { type VariantProps } from "tailwind-variants/lite";
declare const chip: import("tailwind-variants/config").TVReturnType<{
    variant: {
        default: string;
        guide: string;
    };
}, undefined, "inline-block rounded-2 border border-border-subtle px-8 py-2 font-mono text-13 uppercase tracking-80 text-text-secondary", undefined, undefined, undefined>;
export type ChipProps = VariantProps<typeof chip> & {
    children: ReactNode;
};
export declare function Chip({ variant, children }: ChipProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=Chip.d.ts.map