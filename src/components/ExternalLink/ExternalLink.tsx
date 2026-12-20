import type { AnchorHTMLAttributes, ReactNode } from "react";

export type ExternalLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "target" | "rel"
> & {
  children: ReactNode;
  className?: string;
};
export function ExternalLink({ children, href, className, ...props }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className || ""}
    >
      {children}
    </a>
  );
}
