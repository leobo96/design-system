// Shared component library for @leobo96/design-system.
// Every component uses only theme.css tokens — nothing from SITE-ONLY.md.
// Sites import what they need and add their own extensions on top.
export { Typography } from "./components/Typography/Typography";
export { Section } from "./components/Section/Section";
export { CodeBlock } from "./components/CodeBlock/CodeBlock";
export { SkipLink } from "./components/SkipLink/SkipLink";
export { Chip } from "./components/Chip/Chip";
export { ExternalLink } from "./components/ExternalLink/ExternalLink";
export { Button } from "./components/Button/Button";
export { Icon } from "./components/Icon/Icon";
export { MilanTime } from "./components/MilanTime/MilanTime";
export { SignatureRule } from "./components/SignatureRule/SignatureRule";
export { LinkRow } from "./components/LinkRow/LinkRow";
export { IndexSection } from "./components/IndexSection/IndexSection";
export { SectionGroup } from "./components/SectionGroup/SectionGroup";
export { PageFooter } from "./components/PageFooter/PageFooter";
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
export { Layout } from "./components/Layout/Layout";
export { DocsPageLayout } from "./components/DocsPageLayout/DocsPageLayout";
export { PageFoot } from "./components/PageFoot/PageFoot";
export { WikiLayout } from "./components/WikiLayout/WikiLayout";
export { Header } from "./components/WikiLayout/Header";
export { Palette } from "./components/WikiLayout/Palette";
export { Footer } from "./components/WikiLayout/Footer";
export { useTheme } from "./components/WikiLayout/useTheme";
// Site layout: abstract document shell + navigation + colophon.
// Sites inject their own content (nav items, signature, theme state) via props.
export { SiteLayout, } from "./components/SiteLayout/SiteLayout";
export { Navigation, } from "./components/SiteLayout/Navigation";
export { Colophon } from "./components/SiteLayout/Colophon";
export { useScrollSpy } from "./components/SiteLayout/useScrollSpy";
// Motion primitives (variants, durations, easing, motionReduced, useReveal).
// Callers apply them to their own motion elements — no element is extracted here.
// The `motion` library itself is NOT re-exported; design-system owns it as a
// dependency and exposes motion-backed components instead.
export { MOTION_DURATION, MOTION_EASE, HERO_STAGGER_CHILDREN, heroContainer, heroChild, revealRow, motionReduced, useReveal, } from "./lib/motion";
//# sourceMappingURL=index.js.map