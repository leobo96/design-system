// Site navigation: rail content + top bar. Contains the theme toggle and
// Elsewhere links; the rail shell and its behaviour live in ../Rail.
// Layout, look and text sit on different elements.
// All data is injected via props; no import from outside the design system.
import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "../../components/ExternalLink/ExternalLink";
import { Icon } from "../../components/Icon/Icon";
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
  "flex min-h-size-44 min-w-size-44 flex-col items-start justify-center";
const RAIL_NAV =
  "grid justify-items-start rail-640:grid-cols-halves rail-640:gap-x-12";
const RAIL_BLOCK =
  "grid w-fit justify-items-start rail-640:w-auto rail-640:grid-cols-halves rail-640:gap-x-12";
const RAIL_LINK =
  "inline-flex min-h-size-48 items-center py-12 rail-850:min-h-size-44 rail-short:min-h-size-44";
const RAIL_NAV_LINK = cx(RAIL_LINK, "-mr-12 min-w-size-44 pr-12");
const RAIL_ELSEWHERE_LINK = cx(RAIL_LINK, "rail-640:last:col-span-full");
const RAIL_LABEL_PLACE =
  "mb-8 justify-self-stretch rail-640:col-span-full rail-640:mb-0 rail-850:mb-4 rail-short:mb-2";
const RAIL_LABEL_LOOK = "border-0 border-t border-dotted border-border-subtle";
const RAIL_LABEL_PAD = "pt-16 rail-479:pt-4 rail-850:pt-12 rail-short:pt-8";
const RAIL_TIME_PLACE = "self-start rail-short:self-center";
const RAIL_TIME_LOOK =
  "border-0 border-t border-dotted border-border-subtle rail-short:border-t-0 rail-short:border-l";
const RAIL_TIME_PAD = "pt-8 rail-short:pt-0 rail-short:pl-8";
const BAR_PLACE =
  "sticky top-0 z-bar -mx-28 hidden max-rail:block max-phone:-mx-20 print:hidden!";
const BAR_LOOK =
  "border-0 border-b border-solid border-border-subtle bg-surface-page";
const BAR_ROW =
  "flex flex-nowrap items-center justify-between gap-8 px-28 py-8 max-phone:px-20 narrow:px-12 tablet:gap-24 tiny:gap-4 tiny:px-12";
const BAR_NAV =
  "flex flex-nowrap gap-x-16 gap-y-2 narrow:gap-x-8 tablet:flex-none tablet:justify-start tablet:gap-x-28 tablet:pr-0 tiny:gap-x-4 font-mono text-13 whitespace-nowrap narrow:tracking-neg-50 tiny:text-12 tiny:tracking-neg-110";
const BAR_LINK =
  "-mr-12 inline-flex min-h-size-44 min-w-size-44 items-center gap-4 py-8 pr-12 tiny:gap-2 no-underline text-text-secondary";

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
            <Typography preset="railMark" as="span">
              {signature.mark}
            </Typography>
            <span className="mt-8 rail-479:mt-4">
              <SignatureRule />
            </span>
            <Typography preset="railNote" as="span">
              {signature.note}
            </Typography>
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
                className={cx(RAIL_NAV_LINK)}
                href={`#${item.id}`}
                aria-current={
                  !topbar && activeId === item.id ? "true" : undefined
                }
                onClick={() => onNavigate(item.id)}
              >
                <Typography preset="navItem" as="span">
                  {item.label}
                </Typography>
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
                <Typography
                  preset="railHeading"
                  as="span"
                  aria-hidden="true"
                >
                  Elsewhere
                </Typography>
              </div>
            </div>
          </div>
          {aboutLinks.map((link) => (
            <div key={link.href} className={cx(RAIL_ELSEWHERE_LINK)}>
              <a
                href={link.href}
                className={cx(RAIL_LABEL_PAD, "underline underline-offset-auto underline-offset-link focus-visible:underline-offset-link focus-visible:text-text-primary")}
                aria-current={
                  activeId === "about" &&
                  link.href === window.location.href
                    ? "true"
                    : undefined
                }
              >
                {link.label}
              </a>
            </div>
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
                    <Typography preset="navItem" as="span">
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
