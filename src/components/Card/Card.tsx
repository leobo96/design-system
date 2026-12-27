// One card for every grid: an icon slot, a title, one line, a tag and meta.
// Outlined or flat (flat merges with the page). A card with an `href` is wholly
// clickable through its title link; further links sit above that, so every
// link card behaves the same.
import type { ReactNode } from "react";
import { Typography } from "../Typography/Typography";
import { ExternalLink } from "../ExternalLink/ExternalLink";

export type CardLink = { label: string; href: string; external?: boolean };

export type CardProps = {
  title: ReactNode;
  href?: string;
  /** Opens in a new tab and marks the title with ↗. */
  external?: boolean;
  /** `filled` is for a fact that leads nowhere: a fill and no border. */
  variant?: "outlined" | "flat" | "filled";
  /** A 24px glyph or logo, decorative. */
  icon?: ReactNode;
  /** One line of description. */
  line?: ReactNode;
  /** Mono note at the foot: a plugin, a count, a degree. */
  meta?: ReactNode;
  /** Accent mono label above the meta, e.g. "start here". */
  tag?: ReactNode;
  links?: CardLink[];
  /** `mono` for identifiers, `italic` for note titles, `large` for projects. */
  titleStyle?: "default" | "mono" | "italic" | "large";
  /** `beside` puts the icon left of the text from 641px (above it on a phone). */
  iconPlacement?: "top" | "beside";
  /** Heading level, when the grid's cards are headings. Default "p". */
  titleAs?: "p" | "h2" | "h3";
};

const BOX = "relative flex h-full min-w-0 flex-col items-start gap-8 rounded-8";
const BESIDE = "phone:flex-row phone:gap-12";
const OUTLINED = "box-border min-h-64 border border-border-subtle p-12 phone:p-16";
const FILLED = "box-border min-h-64 bg-surface-card p-12 phone:p-16";
const PRESSABLE =
  "transition-colors duration-hover ease-out hover:border-accent-text-small hover:bg-surface-card active:border-text-primary active:bg-surface-card";

const TITLE = {
  default: { preset: "lead" },
  mono: { preset: "regular", fontVariant: "mono", weight: "semibold" },
  italic: { preset: "body", italic: true },
  large: { preset: "jobTitle", weight: "semibold" },
} as const;

export function Card({
  title,
  href,
  external = false,
  variant = "outlined",
  icon,
  line,
  meta,
  tag,
  links,
  titleStyle = "default",
  titleAs = "p",
  iconPlacement = "top",
}: CardProps) {
  const outlined = variant === "outlined";
  const flat = variant === "flat";
  const flatTitle = flat && titleStyle === "default" ? ({ preset: "body" } as const) : TITLE[titleStyle];
  const mark = external ? <span aria-hidden="true" className="font-mono text-regular"> ↗</span> : null;
  const newTab = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <div className={[BOX, outlined ? OUTLINED : flat ? "py-12" : FILLED, outlined && href ? PRESSABLE : "", iconPlacement === "beside" ? BESIDE : ""].filter(Boolean).join(" ")}>
      {icon ? (
        <span aria-hidden="true" className="flex h-24 items-center text-text-secondary">{icon}</span>
      ) : null}
      <div className="flex min-w-0 max-w-full flex-col items-start gap-8">
      <span className="min-w-0 max-w-full wrap-anywhere">
        <Typography {...flatTitle} as={titleAs}>
          {href ? (
            <a href={href} {...newTab} className={`card-link text-text-primary ${flat ? "underline active:bg-surface-card" : "no-underline"}`}>
              {title}
              {mark}
            </a>
          ) : (
            title
          )}
        </Typography>
      </span>
      {line ? <Typography preset="body" tone="secondary">{line}</Typography> : null}
      {tag ? (
        <Typography preset="small" fontVariant="mono" tone="accent" weight="semibold" as="span">{tag}</Typography>
      ) : null}
      {meta ? (
        <Typography preset="small" fontVariant="mono" tone="secondary" as="span">{meta}</Typography>
      ) : null}
      {links?.length ? (
        <span className="relative z-10 flex flex-wrap gap-x-20 font-mono text-small">
          {links.map((l) =>
            l.external ? (
              <ExternalLink key={l.href} href={l.href} className="inline-flex min-h-44 items-center">{`${l.label} ↗`}</ExternalLink>
            ) : (
              <a key={l.href} href={l.href} className="inline-flex min-h-44 items-center">{l.label}</a>
            ),
          )}
        </span>
      ) : null}
      </div>
    </div>
  );
}
