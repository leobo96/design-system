import { Typography } from "../Typography/Typography";
import type { Entry, EntryTitleProps } from "./types";

export type { EntryTitleProps } from "./types";

/* Product logo lockup in the entry head (Leonardo, 16 Dec 2026):
   every product mark is the same squircle tile before the serif
   title. Third-party marks render greyscale so brand colours never
   enter the palette; the 96* mark keeps its palette colours. */
export function EntryTitle({
  entry,
  linked,
}: EntryTitleProps) {
  const title = (
    <Typography preset="jobTitle" as="span">
      {linked ? (
        <span className="underline decoration-accent-primary decoration-1 underline-offset-3">{entry.title}</span>
      ) : (
        entry.title
      )}
      {entry.logo === "asterisk" ? (
        <span className="text-vivid-once" aria-hidden="true">*</span>
      ) : null}
      {linked ? (
        <span className="ml-4" aria-hidden="true">
          <Typography preset="small" fontVariant="mono" tone="inherit" as="span">↗</Typography>
        </span>
      ) : null}
    </Typography>
  );
  if (!entry.logo || entry.logo === "asterisk") return title;
  const img = (
    <span className="grid shrink-0 overflow-hidden rounded-8 ring-1 ring-border-subtle">
      <span className={logoMark({ mono: !entry.logo.colour })}>
        <img
          className="block object-contain"
          src={entry.logo.src}
          alt={entry.logo.alt}
          width={entry.logo.width}
          height={entry.logo.height}
          loading="lazy"
          style={{ width: entry.logo.width, height: entry.logo.height }}
        />
      </span>
    </span>
  );
  return (
    <span className="inline-flex items-center gap-12">
      {img}
      {title}
    </span>
  );
}

function logoMark({ mono }: { mono: boolean }) {
  return mono ? "filter-logo-mono" : "";
}
