// Shared component library for @leobo96/design-system.
// Every component uses only theme.css tokens — nothing from SITE-ONLY.md.
// Sites import what they need and add their own extensions on top.
// Presentational / content components
export { Typography } from "./components/Typography/Typography";
export { CodeBlock } from "./components/CodeBlock/CodeBlock";
export { Chip } from "./components/Chip/Chip";
export { ExternalLink } from "./components/ExternalLink/ExternalLink";
export { Button } from "./components/Button/Button";
export { Icon } from "./components/Icon/Icon";
export { MilanTime } from "./components/MilanTime/MilanTime";
export { SignatureRule } from "./components/SignatureRule/SignatureRule";
export { LinkRow } from "./components/LinkRow/LinkRow";
export { IndexSection } from "./components/IndexSection/IndexSection";
export { ThemeToggle } from "./components/ThemeToggle/ThemeToggle";
export { InstallCommand } from "./components/InstallCommand/InstallCommand";
export { FallbackNote } from "./components/FallbackNote/FallbackNote";
export { LinkList } from "./components/LinkList/LinkList";
export { DataList } from "./components/DataList/DataList";
export { RevealList } from "./components/RevealList/RevealList";
export { EntryList } from "./components/EntryList/EntryList";
export { EntryItem } from "./components/EntryList/EntryItem";
export { EntryTitle } from "./components/EntryList/EntryTitle";
export { Segments } from "./components/EntryList/Segments";
export { Reveal } from "./components/Reveal/Reveal";
export { PageFooter } from "./components/PageFooter/PageFooter";
export { Breadcrumb } from "./components/Breadcrumb/Breadcrumb";
export { OnThisPage } from "./components/OnThisPage/OnThisPage";
export { PrevNext } from "./components/PrevNext/PrevNext";
// Layout components (separate from content per R-layout-folder)
export { Section } from "./layout/Section/Section";
export { SectionGroup } from "./layout/SectionGroup/SectionGroup";
export { Sidebar } from "./layout/Sidebar/Sidebar";
export { SkipLink } from "./layout/SkipLink/SkipLink";
export { Layout } from "./layout/Layout/Layout";
export { DocsPageLayout } from "./layout/DocsPageLayout/DocsPageLayout";
export { PageFoot } from "./layout/PageFoot/PageFoot";
export { WikiLayout } from "./layout/WikiLayout/WikiLayout";
export { Header } from "./layout/WikiLayout/Header";
export { PaletteContainer } from "./layout/WikiLayout/PaletteContainer";
export { Palette } from "./layout/WikiLayout/Palette";
export { useSearchIndex } from "./layout/WikiLayout/useSearchIndex";
export { Footer } from "./layout/WikiLayout/Footer";
export { useTheme } from "./layout/WikiLayout/useTheme";
// Site layout: abstract document shell + navigation + colophon.
// Sites inject their own content (nav items, signature, theme state) via props.
export { SiteLayout, } from "./layout/SiteLayout/SiteLayout";
export { Navigation, } from "./layout/SiteLayout/Navigation";
export { Colophon } from "./layout/SiteLayout/Colophon";
export { useScrollSpy } from "./layout/SiteLayout/useScrollSpy";
// Motion primitives (variants, durations, easing, motionReduced, useReveal).
// Callers apply them to their own motion elements — no element is extracted here.
// The `motion` library itself is NOT re-exported; design-system owns it as a
// dependency and exposes motion-backed components instead.
export { MOTION_DURATION, MOTION_EASE, HERO_STAGGER_CHILDREN, heroContainer, heroChild, revealRow, motionReduced, useReveal, } from "./lib/motion";
//# sourceMappingURL=index.js.map