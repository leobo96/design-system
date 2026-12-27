export type NavListItem = { label: string; href: string; current?: boolean; onClick?: () => void };

export type NavListProps = {
  /** Accessible name of the nav. */
  label: string;
  items: NavListItem[];
};

/** The rail's short list of sections or pages; the current one is filled. */
export function NavList({ label, items }: NavListProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-col">
        {items.map((i) => (
          <li key={i.href}>
            <a
              href={i.href}
              aria-current={i.current ? (i.href.startsWith("#") ? "true" : "page") : undefined}
              onClick={i.onClick}
              className={`flex min-h-44 items-center rounded-8 px-8 font-mono text-regular text-text-primary no-underline hover:bg-surface-card active:bg-surface-card ${i.current ? "bg-surface-card font-semibold" : ""}`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
