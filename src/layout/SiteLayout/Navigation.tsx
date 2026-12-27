// The site's header up to 1023px: brand, theme, language and the menu with the
// in-page sections and the profile links. All data is injected via props.
import { BrandMark } from "../../components/BrandMark/BrandMark";
import { ProfileLinks } from "../../components/ProfileLinks/ProfileLinks";
import { PhoneHeader } from "../PhoneHeader/PhoneHeader";
import { SITE_LABELS, type SiteHeaderProps } from "./types";

export type { SiteHeaderProps };

export function Navigation({
  activeId,
  theme,
  onToggleTheme,
  onNavigate,
  navItems,
  signature,
  language,
  profileLinks = [],
  labels,
}: SiteHeaderProps) {
  const text = { ...SITE_LABELS, ...labels };
  return (
    <PhoneHeader
      brand={<BrandMark mark={signature.mark} href="#home" onClick={() => onNavigate("home")} />}
      theme={{ theme, onToggleTheme, labels: { light: text.light, dark: text.dark, toggle: text.darkMode } }}
      language={language}
      menu={{
        label: text.menu,
        closeLabel: text.closeMenu,
        navLabel: text.sections,
        themeRowLabel: text.themeRow,
        languageRowLabel: text.languageRow,
        groups: [
          {
            id: "sections",
            items: navItems
              .filter((item) => item.id !== "home")
              .map((item) => ({ label: item.label, href: `#${item.id}`, current: activeId === item.id, onClick: () => onNavigate(item.id) })),
          },
        ],
        footer: profileLinks.length ? <ProfileLinks label={text.elsewhere} links={profileLinks} /> : null,
      }}
    />
  );
}
