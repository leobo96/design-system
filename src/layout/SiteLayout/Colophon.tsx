// Page footer: contacts and colophon under a hairline. No signature here: the
// page's one magenta mark lives at its top. All data is injected via props.
import { ProfileLinks, type ProfileLink } from "../../components/ProfileLinks/ProfileLinks";
import { MilanTime } from "../../components/MilanTime/MilanTime";

export type ColophonProps = {
  aboutLinks: readonly ProfileLink[];
  footerColophon: string;
  /** Accessible name of the links. */
  linksLabel?: string;
  city?: string;
};

export function Colophon({ aboutLinks, footerColophon, linksLabel = "Elsewhere", city }: ColophonProps) {
  return (
    <footer className="border-0 border-t border-solid border-border-subtle">
      <div className="flex w-full flex-col gap-8 py-32 font-mono text-small text-text-secondary">
        <ProfileLinks label={linksLabel} links={aboutLinks} />
        <p>
          <span className="font-serif italic">{footerColophon}</span>{" "}
          <MilanTime place="footer" city={city} />
        </p>
      </div>
    </footer>
  );
}
