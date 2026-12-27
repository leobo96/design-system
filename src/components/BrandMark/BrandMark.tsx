import type { ReactNode } from "react";
import { Typography } from "../Typography/Typography";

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

export function BrandMark({ mark, href, label, underline = true, onClick }: BrandMarkProps) {
  return (
    <a href={href} aria-label={label} onClick={onClick} className="inline-flex min-h-44 min-w-44 flex-col items-start justify-center gap-4 whitespace-nowrap text-text-primary no-underline">
      <Typography preset="jobTitle" weight="semibold" as="span">{mark}</Typography>
      {underline ? <span aria-hidden="true" className="h-3 w-28 rounded-2 bg-vivid-once" /> : null}
    </a>
  );
}
