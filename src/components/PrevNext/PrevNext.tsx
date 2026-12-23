import { Typography } from "../Typography/Typography";

export type PrevNextItem = { label: string; href: string; mono?: boolean };

/**
 * Previous / next page links at the foot of a docs page. Renders nothing when
 * both are missing. Texts (`label`, `previousText`, `nextText`) come in already
 * translated; hrefs come in already resolved.
 */
export function PrevNext({
  label,
  previousText,
  nextText,
  prev,
  next,
}: {
  label: string;
  previousText: string;
  nextText: string;
  prev: PrevNextItem | null;
  next: PrevNextItem | null;
}) {
  if (!prev && !next) return null;
  return (
    <nav
      aria-label={label}
      className="flex flex-wrap justify-between gap-16 border-t border-border-subtle pt-24"
    >
      {prev ? (
        <a href={prev.href} rel="prev" className="flex min-h-44 flex-col no-underline">
          <Typography preset="small" fontVariant="mono" uppercase spaced tone="secondary" as="span">
            ← {previousText}
          </Typography>
          <Typography preset={prev.mono ? "body" : "regular"} fontVariant={prev.mono ? "mono" : "inherit"} as="span">
            {prev.label}
          </Typography>
        </a>
      ) : (
        <span />
      )}
      {next ? (
        <a
          href={next.href}
          rel="next"
          className="flex min-h-44 flex-col items-end text-right no-underline"
        >
          <Typography preset="small" fontVariant="mono" uppercase spaced tone="secondary" as="span">
            {nextText} →
          </Typography>
          <Typography preset={next.mono ? "body" : "regular"} fontVariant={next.mono ? "mono" : "inherit"} as="span">
            {next.label}
          </Typography>
        </a>
      ) : null}
    </nav>
  );
}