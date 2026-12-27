// The three places to find him: a label heading then one link per profile,
// each with the icon a collapsed rail keeps. Uses only theme.css tokens.
import type { ReactNode } from "react";
import { Typography } from "../Typography/Typography";

export type ProfileLink = {
  label: string;
  short: string;
  href: string;
  icon: ReactNode;
};

export type ProfileLinksProps = {
  label: string;
  links: ProfileLink[];
};

export function ProfileLinks({ label, links }: ProfileLinksProps) {
  return (
    <div className="flex flex-col gap-12">
      <Typography
        preset="small"
        fontVariant="mono"
        uppercase
        as="span"
      >
        {label}
      </Typography>
      <nav className="flex flex-col gap-8" aria-label={label}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="flex items-center gap-12 min-h-44"
          >
            <span className="shrink-0">{link.icon}</span>
            <Typography preset="small" fontVariant="mono" as="span">
              {link.short}
            </Typography>
          </a>
        ))}
      </nav>
    </div>
  );
}
