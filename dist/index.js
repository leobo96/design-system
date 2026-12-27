// Shared component library for @leobo96/design-system.
// Every component uses only theme.css tokens — nothing from SITE-ONLY.md.
// Sites import what they need and add their own extensions on top.
// Presentational / content components
export { Typography } from "./components/Typography/Typography.js";
export { CodeBlock } from "./components/CodeBlock/CodeBlock.js";
export { Chip } from "./components/Chip/Chip.js";
export { ExternalLink } from "./components/ExternalLink/ExternalLink.js";
export { Button } from "./components/Button/Button.js";
export { Icon } from "./components/Icon/Icon.js";
export { MilanTime } from "./components/MilanTime/MilanTime.js";
export { SignatureRule } from "./components/SignatureRule/SignatureRule.js";
export { LinkRow } from "./components/LinkRow/LinkRow.js";
export { IndexSection } from "./components/IndexSection/IndexSection.js";
export { ThemeToggle } from "./components/ThemeToggle/ThemeToggle.js";
export { Card } from "./components/Card/Card.js";
export { CardGrid } from "./components/CardGrid/CardGrid.js";
export { IconButton } from "./components/IconButton/IconButton.js";
export { LanguageSwitch } from "./components/LanguageSwitch/LanguageSwitch.js";
export { Flag } from "./components/Flag/Flag.js";
export { FilterField } from "./components/FilterField/FilterField.js";
export { EmptyState } from "./components/EmptyState/EmptyState.js";
export { TypeNav } from "./components/TypeNav/TypeNav.js";
export { NavList } from "./components/NavList/NavList.js";
export { ProfileLinks } from "./components/ProfileLinks/ProfileLinks.js";
export { BrandMark } from "./components/BrandMark/BrandMark.js";
export { InstallCommand } from "./components/InstallCommand/InstallCommand.js";
export { FallbackNote } from "./components/FallbackNote/FallbackNote.js";
export { LinkList } from "./components/LinkList/LinkList.js";
export { DataList } from "./components/DataList/DataList.js";
export { RevealList } from "./components/RevealList/RevealList.js";
export { EntryList } from "./components/EntryList/EntryList.js";
export { EntryItem } from "./components/EntryList/EntryItem.js";
export { EntryTitle } from "./components/EntryList/EntryTitle.js";
export { Segments } from "./components/EntryList/Segments.js";
export { Prose } from "./components/Prose/Prose.js";
export { Reveal } from "./components/Reveal/Reveal.js";
export { PageFooter } from "./components/PageFooter/PageFooter.js";
export { Breadcrumb } from "./components/Breadcrumb/Breadcrumb.js";
export { OnThisPage } from "./components/OnThisPage/OnThisPage.js";
export { PrevNext } from "./components/PrevNext/PrevNext.js";
// Layout components (separate from content per R-layout-folder)
export { Section } from "./layout/Section/Section.js";
export { Slab } from "./layout/Slab/Slab.js";
export { SectionGroup } from "./layout/SectionGroup/SectionGroup.js";
export { Sidebar } from "./layout/Sidebar/Sidebar.js";
export { SkipLink } from "./layout/SkipLink/SkipLink.js";
export { Layout } from "./layout/Layout/Layout.js";
export { DocsPageLayout } from "./layout/DocsPageLayout/DocsPageLayout.js";
export { PageFoot } from "./layout/PageFoot/PageFoot.js";
export { WikiLayout } from "./layout/WikiLayout/WikiLayout.js";
export { Header } from "./layout/WikiLayout/Header.js";
export { PaletteContainer } from "./layout/WikiLayout/PaletteContainer.js";
export { Palette } from "./layout/WikiLayout/Palette.js";
export { useSearchIndex } from "./layout/WikiLayout/useSearchIndex.js";
export { Footer } from "./layout/WikiLayout/Footer.js";
export { useTheme } from "./layout/WikiLayout/useTheme.js";
export { Rail } from "./layout/Rail/Rail.js";
export { LandingFrame } from "./layout/LandingFrame/LandingFrame.js";
export { PhoneHeader } from "./layout/PhoneHeader/PhoneHeader.js";
export { useRail, RAIL_STORAGE_KEY } from "./layout/Rail/useRail.js";
// Site layout: abstract document shell + navigation + colophon.
// Sites inject their own content (nav items, signature, theme state) via props.
export { SiteLayout, } from "./layout/SiteLayout/SiteLayout.js";
export { Navigation, } from "./layout/SiteLayout/Navigation.js";
export { Colophon } from "./layout/SiteLayout/Colophon.js";
export { useScrollSpy } from "./layout/SiteLayout/useScrollSpy.js";
// Motion primitives (variants, durations, easing, motionReduced, useReveal).
// Callers apply them to their own motion elements — no element is extracted here.
// The `motion` library itself is NOT re-exported; design-system owns it as a
// dependency and exposes motion-backed components instead.
export { MOTION_DURATION, MOTION_EASE, HERO_STAGGER_CHILDREN, heroContainer, heroChild, revealRow, motionReduced, useReveal, } from "./lib/motion.js";
//# sourceMappingURL=index.js.map