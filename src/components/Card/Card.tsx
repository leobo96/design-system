// A flat card: optional icon, title (as a heading), optional meta line, and an
// optional link that makes the whole card a navigation target. Sites compose
// CardGrids of these. Uses only theme.css tokens.
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { tv, type VariantProps } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";

const card = tv({
  base: "border border-border-subtle rounded-2 bg-surface-card p-20 flex flex-col gap-12",
  variants: {
    variant: {
      flat: "border border-border-subtle bg-surface-card p-20",
    },
  },
  defaultVariants: { variant: "flat" },
});

const iconPlacement = {
  beside: "flex items-start gap-16",
};

type HeadingElement = "h2" | "h3" | "h4";

export type CardLink = { label: string; href: string; external: boolean };

export type CardProps = VariantProps<typeof card> & {
  titleAs?: HeadingElement;
  titleStyle?: "mono" | "large" | "italic";
  icon?: ReactNode;
  title?: string;
  meta?: string;
  iconPlacement?: "beside";
  href?: string;
  external?: boolean;
  line?: string;
  links?: CardLink[];
};

export function Card({
  variant,
  titleAs = "h3",
  titleStyle,
  icon,
  title,
  meta,
  iconPlacement: placement,
  href,
  external,
  line,
  links,
}: CardProps) {
  const classes = card({ variant });

  const Heading: { [key in HeadingElement]: React.ElementType } = {
    h2: "h2",
    h3: "h3",
    h4: "h4",
  };
  const TitleTag = Heading[titleAs];

  const titleNode = title ? (
    <TitleTag className="m-0">
      <Typography
        preset={
          titleStyle === "mono"
            ? "small"
            : titleStyle === "large"
              ? "sectionHeading"
              : "body"
        }
        fontVariant={titleStyle === "mono" ? "mono" : undefined}
        italic={titleStyle === "italic"}
        as="span"
      >
        {title}
      </Typography>
    </TitleTag>
  ) : null;

  const metaNode = meta ? (
    <Typography preset="small" fontVariant="mono" as="span">
      {meta}
    </Typography>
  ) : null;

  const lineNode = line ? (
    <Typography preset="small" fontVariant="mono" as="span">
      {line}
    </Typography>
  ) : null;

  const head = (
    <div className={`flex flex-col gap-8 ${placement === "beside" ? iconPlacement.beside : ""}`}>
      {icon && <div className="shrink-0">{icon}</div>}
      <div>{titleNode}</div>
      {metaNode}
    </div>
  );

  const linksNode = links ? (
    <div className="mt-8 flex flex-col gap-8">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target={l.external ? "_blank" : undefined}
          rel={l.external ? "noopener noreferrer" : undefined}
          className="flex items-center gap-12 min-h-44"
        >
          <Typography preset="small" fontVariant="mono" as="span">
            {l.label}
          </Typography>
        </a>
      ))}
    </div>
  ) : null;

  const content = (<>
    {head}
    {lineNode && <div className="mt-4">{lineNode}</div>}
    {linksNode}
  </>);

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return <article className={classes}>{content}</article>;
}
