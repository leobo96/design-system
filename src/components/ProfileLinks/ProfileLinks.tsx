import type { ReactNode } from "react";
import { tv } from "tailwind-variants/lite";
import { ExternalLink } from "../ExternalLink/ExternalLink";

export type ProfileLink = {
  label: string;
  href: string;
  icon?: ReactNode;
  /** Used in a `column`, where the rail is too narrow for the label. */
  short?: string;
};

export type ProfileLinksProps = {
  /** Accessible name of the nav. */
  label: string;
  links: readonly ProfileLink[];
  /** `column` in a rail, where a collapsed rail keeps only the icons. */
  direction?: "row" | "column";
};

const list = tv({
  base: "flex font-mono text-small",
  variants: { direction: { row: "flex-wrap gap-x-20", column: "flex-col rail-collapsed:items-center" } },
});

export function ProfileLinks({ label, links, direction = "row" }: ProfileLinksProps) {
  const column = direction === "column";
  return (
    <nav aria-label={label}>
      <ul className={list({ direction })}>
        {links.map((l) => (
          <li key={l.href}>
            <ExternalLink href={l.href} className={`inline-flex min-h-44 items-center gap-8 ${column ? "rail-collapsed:min-w-44 rail-collapsed:justify-center" : ""}`}>
              {l.icon ? <span aria-hidden="true" className="flex flex-none">{l.icon}</span> : null}
              <span className={column && l.icon ? "rail-collapsed:sr-only" : undefined}>{`${(column && l.short) || l.label} ↗`}</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
