import { type ReactNode } from "react";
export type CardGridProps = {
    /** Cards, one per cell. */
    children: ReactNode;
    /** Columns from 641px. Default 3. */
    columns?: 2 | 3;
    /** Columns on a phone. Default 2; 1 for cards with prose, e.g. projects. */
    phone?: 1 | 2;
    /** Match the cards: flat cards need more space between them. */
    variant?: "outlined" | "flat";
    /** Accessible name of the list. */
    label?: string;
};
export declare function CardGrid({ children, columns, phone, variant, label }: CardGridProps): import("react").JSX.Element;
//# sourceMappingURL=CardGrid.d.ts.map