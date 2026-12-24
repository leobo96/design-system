import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "../ExternalLink/ExternalLink";
import { Typography } from "../Typography/Typography";
import type { Segment } from "./types";

export type { Segment } from "./types";

export function Segments({
  segments,
  tall,
}: {
  segments: Segment[];
  tall?: boolean;
}) {
  return (
    <>
      {segments.map((segment) =>
        segment.href ? (
          <span
            key={`${segment.href}`}
            className={cx(
              "inline-block -mx-4 px-4",
              tall ? "-my-12 py-12" : "-my-8 py-8",
            )}
          >
            <ExternalLink href={segment.href}>
              {segment.text}
              <span className="ml-2" aria-hidden="true"><Typography preset="small" fontVariant="mono" tone="inherit" as="span">↗</Typography></span>
            </ExternalLink>
          </span>
        ) : (
          <span key={segment.text}>{segment.text}</span>
        ),
      )}
    </>
  );
}
