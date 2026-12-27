import type { ReactNode } from "react";
import { type VariantProps } from "tailwind-variants/lite";
declare const cardGrid: import("tailwind-variants/config").TVReturnType<{
    variant: {
        flat: string;
    };
}, undefined, "grid gap-y-20", undefined, undefined, undefined>;
export type CardGridProps = VariantProps<typeof cardGrid> & {
    columns?: 1 | 2;
    phone?: 1 | 2;
    children: ReactNode;
};
export declare function CardGrid({ columns, children }: CardGridProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=CardGrid.d.ts.map