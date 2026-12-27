export type TypeNavProps = {
  /** Accessible name of the nav. */
  label: string;
  items: { label: string; href: string; count?: number }[];
};

/** Jump links to each typed section of a long page: two per row on a phone. */
export function TypeNav({ label, items }: TypeNavProps) {
  return (
    <nav aria-label={label}>
      <ul className="grid grid-cols-2 gap-8 phone:grid-cols-4">
        {items.map((i) => (
          <li key={i.href}>
            <a href={i.href} className="box-border flex min-h-44 items-center justify-between gap-8 rounded-8 border border-border-subtle px-12 font-mono text-small text-text-primary no-underline hover:border-accent-text-small active:bg-surface-card">
              <span>{i.label}</span>
              {i.count === undefined ? null : <span className="text-text-secondary">{i.count}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
