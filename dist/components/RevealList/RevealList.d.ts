import type { ReactNode } from "react";
export type RevealListProps = {
    className?: string;
    children: ReactNode;
};
export type RevealListItemProps = {
    className?: string;
    children: ReactNode;
};
export type RevealListComponent = {
    (props: RevealListProps): ReactNode;
    Item: (props: RevealListItemProps) => ReactNode;
};
export declare const RevealList: RevealListComponent;
//# sourceMappingURL=RevealList.d.ts.map