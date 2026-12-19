// Shared component library for @leobo96/design-system.
// Every component uses only theme.css tokens — nothing from SITE-ONLY.md.
// Sites import what they need and add their own extensions on top.

export { Typography, type Role } from "./components/Typography/Typography";
export { Section, type SectionRhythm } from "./components/Section/Section";
export { CodeBlock, type CodeBlockProps } from "./components/CodeBlock/CodeBlock";
export { SkipLink, type SkipLinkProps } from "./components/SkipLink/SkipLink";
export { Chip, type ChipProps } from "./components/Chip/Chip";
export { ExternalLink, type ExternalLinkProps } from "./components/ExternalLink/ExternalLink";
export { Button, type ButtonProps } from "./components/Button/Button";
export { Icon } from "./components/Icon/Icon";
export { MilanTime } from "./components/MilanTime/MilanTime";
export { SignatureRule } from "./components/SignatureRule/SignatureRule";
export { LinkRow } from "./components/LinkRow/LinkRow";
export { IndexSection } from "./components/IndexSection/IndexSection";
export { SectionGroup } from "./components/SectionGroup/SectionGroup";
export { PageFooter } from "./components/PageFooter/PageFooter";
export { ThemeToggle } from "./components/ThemeToggle/ThemeToggle";
export { InstallCommand, type InstallCommandProps } from "./components/InstallCommand/InstallCommand";
export { FallbackNote, type FallbackNoteProps } from "./components/FallbackNote/FallbackNote";
export { LinkList, type LinkItem } from "./components/LinkList/LinkList";
export { DataList, type DataItem } from "./components/DataList/DataList";
export { RevealList, type RevealListProps, type RevealListItemProps } from "./components/RevealList/RevealList";
export { EntryList, type EntryListProps } from "./components/EntryList/EntryList";
export { EntryItem, type EntryItemProps } from "./components/EntryList/EntryItem";
export { EntryTitle, type EntryTitleProps } from "./components/EntryList/EntryTitle";
export { Segments, type Segment } from "./components/EntryList/Segments";
export type { Entry, EntryGroup, Logo } from "./components/EntryList/types";
export { Reveal, type RevealProps } from "./components/Reveal/Reveal";
export { Layout, type LayoutProps } from "./components/Layout/Layout";
export { DocsPageLayout, type DocsPageLayoutProps } from "./components/DocsPageLayout/DocsPageLayout";
export { PageFoot, type PageFootProps } from "./components/PageFoot/PageFoot";
export { WikiLayout, type WikiLayoutProps } from "./components/WikiLayout/WikiLayout";
export { Header, type HeaderProps } from "./components/WikiLayout/Header";
export { Palette, type PaletteProps } from "./components/WikiLayout/Palette";
export { Footer, type FooterProps } from "./components/WikiLayout/Footer";
export { useTheme, type Theme } from "./components/WikiLayout/useTheme";

// Site layout: abstract document shell + navigation + colophon.
// Sites inject their own content (nav items, signature, theme state) via props.
export {
  SiteLayout,
  type SiteLayoutProps,
} from "./components/SiteLayout/SiteLayout";
export {
  Navigation,
  type SiteHeaderProps,
} from "./components/SiteLayout/Navigation";
export { Colophon, type ColophonProps } from "./components/SiteLayout/Colophon";
export { useScrollSpy } from "./components/SiteLayout/useScrollSpy";
export type {
  ThemeToggleProps,
} from "./components/SiteLayout/types";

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
