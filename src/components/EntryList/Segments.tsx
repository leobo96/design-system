import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "../ExternalLink/ExternalLink";
import { Icon } from "../Icon/Icon";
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
          <div
            key={`${segment.href}`}
            className={cx(
              "inline-block -mx-4 px-4",
              tall ? "-my-12 py-12" : "-my-8 py-8",
            )}
          >
            <ExternalLink href={segment.href}>
              <Typography preset="inlineLink" as="span">
                {segment.text}
              </Typography>
              <Icon id="external" />
            </ExternalLink>
          </div>
        ) : (
          <Typography key={segment.text} preset="inlineLink" as="span">
            {segment.text}
          </Typography>
        ),
      )}
    </>
  );
}
