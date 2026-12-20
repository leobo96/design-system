import type { AnchorHTMLAttributes, ReactNode } from "react";

export type ExternalLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "target" | "rel"
> & {
  children: ReactNode;
};
export function ExternalLink({ children, href, ...props }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1"
    >
      {children}
      <span className="inline-block" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
