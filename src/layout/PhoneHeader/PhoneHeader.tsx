// The header up to 1023px: brand, theme switch, search, language and the menu
// button. Below 390px theme and language move into the menu. The menu is a
// modal dialog with the same header row, so focus stays inside, Esc closes it
// and focus returns to the menu button.
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { Icon } from "../../components/Icon/Icon";
import { IconButton } from "../../components/IconButton/IconButton";
import { LanguageSwitch, type LanguageSwitchProps } from "../../components/LanguageSwitch/LanguageSwitch";
import { ThemeToggle, type ThemeToggleProps } from "../../components/ThemeToggle/ThemeToggle";
import { Typography } from "../../components/Typography/Typography";

export type MenuItem = {
  label: string;
  href: string;
  current?: boolean;
  onClick?: () => void;
  sections?: MenuGroup[];
};
export type MenuGroup = { id: string; title?: string; items: MenuItem[] };

export type PhoneMenu = {
  /** Accessible name of the menu button. */
  label: string;
  closeLabel: string;
  /** Accessible name of the nav inside the menu. */
  navLabel: string;
  groups: MenuGroup[];
  themeRowLabel?: string;
  languageRowLabel?: string;
  /** Under the links: profile links, a source link. */
  footer?: ReactNode;
};

export type PhoneHeaderProps = {
  brand: ReactNode;
  theme?: ThemeToggleProps;
  search?: { label: string; onClick: () => void };
  language?: LanguageSwitchProps;
  menu: PhoneMenu;
};

const ROW = "box-border flex h-header items-center gap-4 border-b border-border-subtle bg-surface-page px-20 tiny:px-8";
const MENU_ROW = "min-h-44 items-center justify-between gap-12 border-b border-border-subtle";

function Items({ items }: { items: MenuItem[] }) {
  return (
    <ul className="flex flex-col">
      {items.map((i) => (
        <li key={i.href}>
          <a
            href={i.href}
            aria-current={i.current ? (i.href.startsWith("#") ? "true" : "page") : undefined}
            onClick={i.onClick}
            className={`flex ${MENU_ROW} no-underline active:bg-surface-card ${i.current ? "font-semibold text-accent-text-small" : "text-text-primary"}`}
          >
            <Typography preset="quiet" tone="inherit" weight={i.current ? "semibold" : undefined} as="span">{i.label}</Typography>
          </a>
          {i.sections ? (
            <div className="pl-16">
              <Groups groups={i.sections} />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function Groups({ groups }: { groups: MenuGroup[] }) {
  return groups.map((g) => (
    <div key={g.id} className="flex flex-col">
      {g.title ? (
        <div className="pt-16">
          <Typography preset="small" fontVariant="mono" tone="secondary" uppercase spaced>{g.title}</Typography>
        </div>
      ) : null}
      <Items items={g.items} />
    </div>
  ));
}

export function PhoneHeader({ brand, theme, search, language, menu }: PhoneHeaderProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const navigated = useRef(false);

  const open = () => {
    navigated.current = false;
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    dialog.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "center" });
  };
  const close = () => dialog.current?.close();
  const onClose = () => {
    document.documentElement.style.overflow = "";
    if (!navigated.current) opener.current?.focus();
  };
  // A link closes the menu, a same-page anchor included.
  const onLinkClick = (e: MouseEvent) => {
    if (!(e.target as Element).closest("a")) return;
    navigated.current = true;
    close();
  };

  useEffect(() => {
    const rail = window.matchMedia("(min-width: 1024px)");
    rail.addEventListener("change", close);
    return () => {
      rail.removeEventListener("change", close);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const controls = (
    <>
      {theme ? <span data-needs-js className="inline-flex slim:hidden"><ThemeToggle {...theme} showWord={false} /></span> : null}
      {search ? (
        <span data-needs-js className="inline-flex">
          <IconButton label={search.label} onClick={() => { close(); search.onClick(); }}>
            <Icon id="search" />
          </IconButton>
        </span>
      ) : null}
      {language ? <span data-needs-js className="inline-flex slim:hidden"><LanguageSwitch {...language} /></span> : null}
    </>
  );

  return (
    <>
      <header className={`${ROW} sticky top-0 z-40 wide:hidden print:hidden!`}>
        <span className="mr-auto flex">{brand}</span>
        {controls}
        <span data-needs-js className="inline-flex">
          <IconButton ref={opener} label={menu.label} aria-expanded={false} aria-haspopup="dialog" onClick={open}>
            <Icon id="menu" />
          </IconButton>
        </span>
      </header>
      {/* The menu and the language list need script; without it their links are listed. */}
      <noscript>
        <style>{"[data-needs-js]{display:none!important}"}</style>
        <nav aria-label={menu.navLabel} className="px-20 wide:hidden tiny:px-8">
          <Groups groups={menu.groups} />
          {language ? (
            <Items items={language.options.flatMap((o) => (o.href ? [{ label: o.label, href: o.href, current: o.code === language.current }] : []))} />
          ) : null}
        </nav>
      </noscript>
      <dialog
        ref={dialog}
        aria-label={menu.navLabel}
        onClose={onClose}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-surface-page p-0 text-text-primary"
      >
        <div className={`${ROW} sticky top-0 z-10`} onClick={onLinkClick}>
          <span className="mr-auto flex">{brand}</span>
          {controls}
          <IconButton label={menu.closeLabel} aria-expanded={true} onClick={close}>
            <Icon id="close" />
          </IconButton>
        </div>
        <div className="px-20 pt-16 pb-32 tiny:px-8" onClick={onLinkClick}>
          <nav aria-label={menu.navLabel}>
            <Groups groups={menu.groups} />
          </nav>
          {theme ? (
            <div className={`${MENU_ROW} hidden slim:flex`}>
              <Typography preset="quiet" as="span">{menu.themeRowLabel ?? "Theme"}</Typography>
              <ThemeToggle {...theme} showWord />
            </div>
          ) : null}
          {language ? (
            <div className={`${MENU_ROW} hidden slim:flex`}>
              <Typography preset="quiet" as="span">{menu.languageRowLabel ?? "Language"}</Typography>
              <LanguageSwitch {...language} />
            </div>
          ) : null}
          {menu.footer ? <div className="pt-8">{menu.footer}</div> : null}
        </div>
      </dialog>
    </>
  );
}
