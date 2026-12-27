// Shared component library for @leobo96/design-system.
// Every component uses only theme.css tokens — nothing from SITE-ONLY.md.
// Sites import what they need and add their own extensions on top.

// Presentational / content components
export { Typography, type Role } from "./components/Typography/Typography";
export { CodeBlock, type CodeBlockProps } from "./components/CodeBlock/CodeBlock";
export { Chip, type ChipProps } from "./components/Chip/Chip";
export { ExternalLink, type ExternalLinkProps } from "./components/ExternalLink/ExternalLink";
export { Button, type ButtonProps } from "./components/Button/Button";
export { Icon, type IconId } from "./components/Icon/Icon";
export { MilanTime } from "./components/MilanTime/MilanTime";
export { SignatureRule } from "./components/SignatureRule/SignatureRule";
export { LinkRow } from "./components/LinkRow/LinkRow";
export { IndexSection } from "./components/IndexSection/IndexSection";
export { ThemeToggle, type ThemeToggleProps } from "./components/ThemeToggle/ThemeToggle";
export { Card, type CardProps, type CardLink } from "./components/Card/Card";
export { CardGrid, type CardGridProps } from "./components/CardGrid/CardGrid";
export { IconButton, type IconButtonProps } from "./components/IconButton/IconButton";
export { LanguageSwitch, type LanguageSwitchProps, type LanguageOption } from "./components/LanguageSwitch/LanguageSwitch";
export { Flag } from "./components/Flag/Flag";
export { FilterField, type FilterFieldProps } from "./components/FilterField/FilterField";
export { EmptyState, type EmptyStateProps } from "./components/EmptyState/EmptyState";
export { TypeNav, type TypeNavProps } from "./components/TypeNav/TypeNav";
export { NavList, type NavListProps, type NavListItem } from "./components/NavList/NavList";
export { ProfileLinks, type ProfileLinksProps, type ProfileLink } from "./components/ProfileLinks/ProfileLinks";
export { BrandMark, type BrandMarkProps } from "./components/BrandMark/BrandMark";
export { InstallCommand, type InstallCommandProps } from "./components/InstallCommand/InstallCommand";
export { FallbackNote, type FallbackNoteProps } from "./components/FallbackNote/FallbackNote";
export { LinkList, type LinkItem } from "./components/LinkList/LinkList";
export { DataList, type DataItem } from "./components/DataList/DataList";
export { RevealList, type RevealListProps, type RevealListItemProps } from "./components/RevealList/RevealList";
export { EntryList, type EntryListProps } from "./components/EntryList/EntryList";
export { EntryItem, type EntryItemProps } from "./components/EntryList/EntryItem";
export { EntryTitle, type EntryTitleProps } from "./components/EntryList/EntryTitle";
export { Segments, type Segment } from "./components/EntryList/Segments";
export { Prose, type ProseProps } from "./components/Prose/Prose";
export type { Entry, EntryGroup, Logo } from "./components/EntryList/types";
export { Reveal, type RevealProps } from "./components/Reveal/Reveal";
export { PageFooter, type PageFooterProps } from "./components/PageFooter/PageFooter";
export { Breadcrumb } from "./components/Breadcrumb/Breadcrumb";
export { OnThisPage } from "./components/OnThisPage/OnThisPage";
export { PrevNext } from "./components/PrevNext/PrevNext";

// Layout components (separate from content per R-layout-folder)
export { Section, type SectionRhythm } from "./layout/Section/Section";
export { Slab, type SlabProps } from "./layout/Slab/Slab";
export { SectionGroup } from "./layout/SectionGroup/SectionGroup";
export { Sidebar } from "./layout/Sidebar/Sidebar";
export { SkipLink, type SkipLinkProps } from "./layout/SkipLink/SkipLink";
export { Layout, type LayoutProps } from "./layout/Layout/Layout";
export { DocsPageLayout, type DocsPageLayoutProps } from "./layout/DocsPageLayout/DocsPageLayout";
export { PageFoot, type PageFootProps } from "./layout/PageFoot/PageFoot";
export { WikiLayout, type WikiLayoutProps } from "./layout/WikiLayout/WikiLayout";
export { Header, type HeaderProps } from "./layout/WikiLayout/Header";
export { PaletteContainer, type PaletteContainerProps } from "./layout/WikiLayout/PaletteContainer";
export { Palette, type PaletteProps } from "./layout/WikiLayout/Palette";
export { useSearchIndex, type SearchIndexEntry } from "./layout/WikiLayout/useSearchIndex";
export { Footer, type FooterProps } from "./layout/WikiLayout/Footer";
export { useTheme, type Theme } from "./layout/WikiLayout/useTheme";
export { Rail, type RailProps, type RailLabels } from "./layout/Rail/Rail";
export { LandingFrame, type LandingFrameProps } from "./layout/LandingFrame/LandingFrame";
export { PhoneHeader, type PhoneHeaderProps, type PhoneMenu, type MenuGroup, type MenuItem } from "./layout/PhoneHeader/PhoneHeader";
export { useRail, RAIL_STORAGE_KEY } from "./layout/Rail/useRail";

// Site layout: abstract document shell + navigation + colophon.
// Sites inject their own content (nav items, signature, theme state) via props.
export {
  SiteLayout,
  type SiteLayoutProps,
} from "./layout/SiteLayout/SiteLayout";
export {
  Navigation,
  type SiteHeaderProps,
} from "./layout/SiteLayout/Navigation";
export { Colophon, type ColophonProps } from "./layout/SiteLayout/Colophon";
export { useScrollSpy } from "./layout/SiteLayout/useScrollSpy";
export type { SiteLabels } from "./layout/SiteLayout/types";

// Motion primitives (variants, durations, easing, motionReduced, useReveal).
// Callers apply them to their own motion elements — no element is extracted here.
// The `motion` library itself is NOT re-exported; design-system owns it as a
// dependency and exposes motion-backed components instead.
export {
  MOTION_DURATION,
  MOTION_EASE,
  HERO_STAGGER_CHILDREN,
  heroContainer,
  heroChild,
  revealRow,
  motionReduced,
  useReveal,
} from "./lib/motion";
