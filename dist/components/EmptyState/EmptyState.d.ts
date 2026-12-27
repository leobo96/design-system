export type EmptyStateProps = {
    /** e.g. `No results for "kubernetes"`. */
    message: string;
    actionLabel?: string;
    onAction?: () => void;
};
/** Nothing matched: says so and offers one way back. */
export declare function EmptyState({ message, actionLabel, onAction }: EmptyStateProps): import("react").JSX.Element;
//# sourceMappingURL=EmptyState.d.ts.map