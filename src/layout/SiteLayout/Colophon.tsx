// Page footer: contacts and colophon under a hairline. No signature here: the
// page's one magenta mark lives at its top. All data is injected via props.
import { ExternalLink } from "../../components/ExternalLink/ExternalLink";
import { MilanTime } from "../../components/MilanTime/MilanTime";

export type ColophonProps = {
  aboutLinks: readonly { label: string; href: string }[];
  footerColophon: string;
};

export function Colophon({ aboutLinks, footerColophon }: ColophonProps) {
  return (
    <footer className="border-0 border-t border-solid border-border-subtle">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-48 py-32 font-mono text-small text-text-secondary max-phone:px-20">
        <nav className="flex flex-wrap gap-x-28 gap-y-4" aria-label="Elsewhere">
          {aboutLinks.map((link) => (
            <ExternalLink key={link.href} href={link.href} className="inline-flex min-h-44 items-center gap-4">
              <span>{link.label}</span>
              <span aria-hidden="true">↗</span>
            </ExternalLink>
          ))}
        </nav>
        <p>
          <span className="font-serif italic">{footerColophon}</span>{" "}
          <MilanTime place="footer" />
        </p>
      </div>
    </footer>
  );
}
