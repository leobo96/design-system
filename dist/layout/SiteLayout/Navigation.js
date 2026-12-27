import { jsx as _jsx } from "react/jsx-runtime";
// The site's header up to 1023px: brand, theme, language and the menu with the
// in-page sections and the profile links. All data is injected via props.
import { BrandMark } from "../../components/BrandMark/BrandMark.js";
import { ProfileLinks } from "../../components/ProfileLinks/ProfileLinks.js";
import { PhoneHeader } from "../PhoneHeader/PhoneHeader.js";
import { SITE_LABELS } from "./types.js";
export function Navigation({ activeId, theme, onToggleTheme, onNavigate, navItems, signature, language, profileLinks = [], labels, }) {
    const text = { ...SITE_LABELS, ...labels };
    return (_jsx(PhoneHeader, { brand: _jsx(BrandMark, { mark: signature.mark, href: "#home", onClick: () => onNavigate("home") }), theme: { theme, onToggleTheme, labels: { light: text.light, dark: text.dark, toggle: text.darkMode } }, language: language, menu: {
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
            footer: profileLinks.length ? _jsx(ProfileLinks, { label: text.elsewhere, links: profileLinks }) : null,
        } }));
}
//# sourceMappingURL=Navigation.js.map