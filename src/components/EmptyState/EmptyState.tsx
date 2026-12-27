import { Typography } from "../Typography/Typography";
import { Icon } from "../Icon/Icon";

export type EmptyStateProps = {
  /** e.g. `No results for "kubernetes"`. */
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** Nothing matched: says so and offers one way back. */
export function EmptyState({ message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div aria-live="polite" className="flex flex-col items-center gap-8 rounded-8 border border-border-subtle px-16 py-32 text-center">
      <span className="text-text-secondary"><Icon id="search" /></span>
      <Typography preset="body">{message}</Typography>
      {actionLabel ? (
        <button type="button" onClick={onAction} className="min-h-44 cursor-pointer border-0 bg-transparent px-16 font-mono text-small text-accent-text-small underline active:bg-surface-card">
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
