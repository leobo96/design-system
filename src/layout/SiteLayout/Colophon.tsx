// Page footer: signature + contacts + colophon, aligned to the reading column
// (not centred). Desktop: hairline + colophon on the page surface — no slab,
// no signature fragment, contacts stay in the rail's Elsewhere. At <=1024px
// the slab returns with the full LB signature above the contacts. Sits above
// the fixed rail, whose height reserves the footer (z-60).
// All data is injected via props; no import from outside the design system.
import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "../../components/ExternalLink/ExternalLink";
import { MilanTime } from "../../components/MilanTime/MilanTime";
import { SignatureRule } from "../../components/SignatureRule/SignatureRule";
import { Typography } from "../../components/Typography/Typography";

export type ColophonProps = {
  signature: { mark: string; note: string };
  aboutLinks: readonly { label: string; href: string }[];
  footerColophon: string;
};

const FOOTER_PLACE = "relative z-footer";
const FOOTER_LOOK =
  "border-t border-border-subtle bg-surface-page max-rail:border-border-on-dark max-rail:bg-surface-dark max-rail**:focus-visible:outline-focus-ring-on-dark rail:dark:border-border-on-dark-strong rail:dark:bg-surface-dark print:bg-transparent";
const FOOTER_BODY = "py-16 max-rail:pt-28 max-rail:pb-32";

const PAGE_GRID =
  "mx-auto grid max-w-size-page-max grid-cols-page justify-center gap-(--spacing-page-gap) px-28 max-rail:block max-rail:max-w-size-page-bar-max max-phone:max-w-size-page-phone-max max-phone:px-20 rail-compact:px-24 print:block";

export function Colophon({
  signature,
  aboutLinks,
  footerColophon,
}: ColophonProps) {
  return (
    <footer className={FOOTER_PLACE}>
      <div className={FOOTER_LOOK}>
        <div className={cx(FOOTER_BODY)}>
          <div className={PAGE_GRID}>
            <div className="col-start-1 min-w-size-0">
              <p
                className="mb-12 flex flex-col items-start rail:hidden print:flex"
                aria-hidden="true"
              >
                <Typography as="span" preset="footerSignatureMark">
                  {signature.mark}
                </Typography>
                <span className="mt-8">
                  <SignatureRule />
                </span>
                <span className={cx("mt-4")}>{signature.note}</span>
              </p>
              <nav
                className={cx(
                  "hidden max-rail:flex flex-wrap gap-x-28 gap-y-4 max-phone:gap-x-16 print:flex",
                )}
                aria-label="Elsewhere"
              >
                {aboutLinks.map((link) => (
                  <ExternalLink
                    href={link.href}
                    className="inline-flex min-h-size-44 items-center text-accent-on-dark decoration-accent-on-dark hover:text-text-on-dark max-phone:whitespace-nowrap"
                  >
                    <Typography preset="elsewhereLink" as="span">
                      {link.label}
                    </Typography>
                    <span
                      className="inline-block align-icon font-mono text-15 leading-none tracking-0 icon-lead no-underline"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </ExternalLink>
                ))}
              </nav>
              <p className={cx("max-rail:mt-8")}>
                {footerColophon} <MilanTime place="footer" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
