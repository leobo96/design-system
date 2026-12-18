export type Crumb = { title: string; href?: string };

/**
 * Breadcrumb trail. Links are plain anchors with a 44px target; the last crumb
 * without an href is the current page. `label` is the nav's accessible name,
 * passed in already translated.
 */
export function Breadcrumb({ label, crumbs }: { label: string; crumbs: Crumb[] }) {
  return (
    <nav aria-label={label} className="font-mono text-13 text-text-secondary">
      <ol className="flex flex-wrap items-center gap-x-8">
        {crumbs.map((c, i) => (
          <li key={`${c.title}-${i}`} className="flex items-center gap-8">
            {c.href ? (
              <a href={c.href} className="inline-flex min-h-44 items-center">
                {c.title}
              </a>
            ) : (
              <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>
                {c.title}
              </span>
            )}
            {i < crumbs.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
