import { Typography } from "../Typography/Typography";

export type Crumb = { title: string; href?: string };

/**
 * Breadcrumb trail. Links are plain anchors with a 44px target; the last crumb
 * without an href is the current page. `label` is the nav's accessible name,
 * passed in already translated.
 */
export function Breadcrumb({ label, crumbs }: { label: string; crumbs: Crumb[] }) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-x-8">
        {crumbs.map((c, i) => (
          <li key={`${c.title}-${i}`} className={i === crumbs.length - 1 ? "flex min-h-44 min-w-0 flex-1 basis-72 items-center gap-8" : "flex min-h-44 items-center gap-8"}>
            {/* The slash leads its crumb, so a wrapped line never ends on one. */}
            {i > 0 ? (
              <Typography preset="small" fontVariant="mono" tone="secondary" as="span" aria-hidden="true">
                /
              </Typography>
            ) : null}
            {c.href ? (
              <a href={c.href} className="inline-flex min-h-44 items-center">
                <Typography preset="small" fontVariant="mono" tone="secondary" as="span">
                  {c.title}
                </Typography>
              </a>
            ) : (
              <span className="min-w-0 truncate">
                <Typography preset="small" fontVariant="mono" tone="secondary" as="span" aria-current={i === crumbs.length - 1 ? "page" : undefined}>
                  {c.title}
                </Typography>
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}