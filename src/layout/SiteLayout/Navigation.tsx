// Site navigation: rail content + top bar. Contains the theme toggle and
// Elsewhere links; the rail shell and its behaviour live in ../Rail.
// Layout, look and text sit on different elements.
// All data is injected via props; no import from outside the design system.
import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "../../components/ExternalLink/ExternalLink";
import { MilanTime } from "../../components/MilanTime/MilanTime";
import { SignatureRule } from "../../components/SignatureRule/SignatureRule";
import { ThemeToggle } from "../../components/ThemeToggle/ThemeToggle";
import { Typography } from "../../components/Typography/Typography";
import { Rail } from "../Rail/Rail";
import type { Theme } from "./types";

export type SiteHeaderProps = {
  activeId: string;
  theme: Theme;
  railExpanded: boolean;
  onToggleTheme: () => void;
  onToggleRail: () => void;
  onNavigate: (id: string) => void;
  topbar: boolean;
  navItems: readonly { id: string; label: string }[];
  aboutLinks: readonly { label: string; href: string }[];
  signature: { mark: string; note: string };
};

const RAIL_MARK =
  "flex min-h-44 min-w-44 flex-col items-start justify-center font-serif text-sectionHeading font-semibold text-text-primary no-underline rail-collapsed:text-body rail-collapsed:whitespace-nowrap";
const RAIL_NOTE =
  "font-serif text-regular font-normal italic text-text-secondary";
const RAIL_NAV =
  "grid justify-items-start rail-640:grid-cols-halves rail-640:gap-x-12";
const RAIL_BLOCK =
  "grid w-fit justify-items-start rail-640:w-auto rail-640:grid-cols-halves rail-640:gap-x-12";
const RAIL_LINK =
  "inline-flex min-h-48 items-center py-12 rail-640:whitespace-nowrap rail-compact:whitespace-nowrap rail-850:min-h-44 rail-short:min-h-44";
const RAIL_NAV_LINK = cx(RAIL_LINK, "-mr-12 min-w-44 pr-12 no-underline");
const RAIL_NAV_CURRENT =
  "text-text-primary child-span:underline child-span:decoration-accent-primary child-span:decoration-2 child-span:underline-offset-4";
const RAIL_NAV_REST =
  "text-text-secondary hover:text-accent-text-small hover:child-span:underline hover:child-span:decoration-accent-primary hover:child-span:underline-offset-4";
const RAIL_ELSEWHERE_LINK = cx(
  RAIL_LINK,
  "gap-4 text-text-secondary underline decoration-accent-primary decoration-1 underline-offset-4 hover:text-accent-text-small rail-640:last:col-span-full",
);
const RAIL_LABEL_PLACE =
  "mb-8 justify-self-stretch rail-640:col-span-full rail-640:mb-0 rail-850:mb-4 rail-short:mb-2";
const RAIL_LABEL_LOOK = "border-0 border-t border-dotted border-border-subtle";
const RAIL_LABEL_PAD = "pt-16 rail-479:pt-4 rail-850:pt-12 rail-short:pt-8";
const RAIL_LABEL_TEXT =
  "text-small font-bold uppercase tracking-140 text-accent-text-small";
const RAIL_TIME_PLACE = "self-start rail-short:self-center";
const RAIL_TIME_LOOK =
  "border-0 border-t border-dotted border-border-subtle rail-short:border-t-0 rail-short:border-l";
const RAIL_TIME_PAD = "pt-8 rail-short:pt-0 rail-short:pl-8";
const BAR_PLACE =
  "sticky top-0 z-50 -mx-28 hidden max-rail:block max-phone:-mx-20 print:hidden!";
const BAR_LOOK =
  "border-0 border-b border-solid border-border-subtle bg-surface-page";
const BAR_ROW =
  "flex flex-nowrap items-center justify-between gap-8 px-28 py-8 max-phone:px-20 narrow:px-12 tablet:gap-24 tiny:gap-4 tiny:px-12";
const BAR_NAV =
  "flex flex-nowrap gap-x-16 gap-y-2 narrow:gap-x-8 tablet:flex-none tablet:justify-start tablet:gap-x-28 tablet:pr-0 tiny:gap-x-4 font-mono text-small whitespace-nowrap narrow:tracking-neg-50 tiny:text-tiny tiny:tracking-neg-110";
const BAR_LINK =
  "-mr-12 inline-flex min-h-44 min-w-44 items-center gap-4 py-8 pr-12 tiny:gap-2 no-underline text-text-secondary";

export function Navigation({
  activeId,
  theme,
  railExpanded,
  onToggleTheme,
  onToggleRail,
  onNavigate,
  topbar,
  navItems,
  aboutLinks,
  signature,
}: SiteHeaderProps) {
  return (
    <>
      <Rail
        expanded={railExpanded}
        onToggle={onToggleRail}
        endFocusSelector="#rail-elsewhere a:last-child"
        head={
          <a
            className={cx(RAIL_MARK)}
            href="#home"
            onClick={() => onNavigate("home")}
          >
            <span className="leading-(--text-sectionHeading--leading)">
              {signature.mark}
            </span>
            <span className="mt-8 rail-479:mt-4">
              <SignatureRule />
            </span>
            <span className={RAIL_NOTE}>{signature.note}</span>
          </a>
        }
        foot={
          <>
            <ThemeToggle
              theme={theme}
              onToggleTheme={onToggleTheme}
              placement="rail"
            />
            <div className={RAIL_TIME_PLACE}>
              <div className={RAIL_TIME_LOOK}>
                <div className={RAIL_TIME_PAD}>
                  <MilanTime place="rail" />
                </div>
              </div>
            </div>
          </>
        }
      >
        <nav className={RAIL_NAV} aria-label="Sections">
          {navItems
            .filter((item) => item.id !== "letture")
            .map((item) => (
              <a
                key={item.id}
                className={cx(
                  RAIL_NAV_LINK,
                  !topbar && activeId === item.id
                    ? RAIL_NAV_CURRENT
                    : RAIL_NAV_REST,
                )}
                href={`#${item.id}`}
                aria-current={
                  !topbar && activeId === item.id ? "true" : undefined
                }
                onClick={() => onNavigate(item.id)}
              >
                <span>{item.label}</span>
              </a>
            ))}
        </nav>

        <div
          className={cx(RAIL_BLOCK, "rail-438:pb-12")}
          id="rail-elsewhere"
        >
          <div className={RAIL_LABEL_PLACE}>
            <div className={RAIL_LABEL_LOOK}>
              <div className={RAIL_LABEL_PAD}>
                <span className={RAIL_LABEL_TEXT} aria-hidden="true">
                  Elsewhere
                </span>
              </div>
            </div>
          </div>
          {aboutLinks.map((link) => (
            <ExternalLink
              key={link.href}
              href={link.href}
              className={RAIL_ELSEWHERE_LINK}
            >
              <span>{link.label}</span>
              <span aria-hidden="true">↗</span>
            </ExternalLink>
          ))}
        </div>
      </Rail>

      <header className={BAR_PLACE}>
        <div className={BAR_LOOK}>
          <div className={BAR_ROW}>
            <nav className={cx(BAR_NAV)} aria-label="Sections">
              {navItems
                .filter((item) => item.id !== "home")
                .map((item) => (
                  <a
                    key={item.id}
                    className={cx(BAR_LINK)}
                    href={`#${item.id}`}
                    aria-current={
                      topbar && activeId === item.id ? "true" : undefined
                    }
                    onClick={() => onNavigate(item.id)}
                  >
                    <Typography preset="small" fontVariant="mono" as="span">
                      {item.label}
                    </Typography>
                  </a>
                ))}
            </nav>
            <ThemeToggle
              theme={theme}
              onToggleTheme={onToggleTheme}
              placement="bar"
            />
          </div>
        </div>
      </header>
    </>
  );
}