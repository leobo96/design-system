import type { AnchorHTMLAttributes, ReactNode } from "react";

export type ExternalLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "target" | "rel"
> & {
  children: ReactNode;
};

/**
 * External link: opens in a new tab with safety attributes applied and an
 * external-link indicator (↗) appended after the children. Link styling
 * (underline, accent, hover) is provided by the caller via className so the
 * component composes with typography presets.
 */
export function ExternalLink({ children, href, className = "", ...props }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 ${className}`}
    >
      {children}
      <span className="inline-block" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
