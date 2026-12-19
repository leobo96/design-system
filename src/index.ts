// Shared component library for @leobo96/design-system.
// Every component uses only theme.css tokens — nothing from SITE-ONLY.md.
// Sites import what they need and add their own extensions on top.

export { Typography, type Role } from "./components/Typography";
export { Section, type SectionRhythm } from "./components/Section";
export { CodeBlock, type CodeBlockProps } from "./components/CodeBlock";
export { SkipLink, type SkipLinkProps } from "./components/SkipLink";
export { Chip, type ChipProps } from "./components/Chip";
export { ExternalLink, type ExternalLinkProps } from "./components/ExternalLink";
export { Button, type ButtonProps } from "./components/Button";
export { Icon } from "./components/Icon";
export { MilanTime } from "./components/MilanTime";
export { SignatureRule } from "./components/SignatureRule";
export { LinkRow } from "./components/LinkRow";
export { IndexSection } from "./components/IndexSection";
export { SectionGroup } from "./components/SectionGroup";
export { PageFooter } from "./components/PageFooter";
export { ThemeToggle } from "./components/ThemeToggle";
export { InstallCommand, type InstallCommandProps } from "./components/InstallCommand";
export { FallbackNote, type FallbackNoteProps } from "./components/FallbackNote";
export { LinkList, type LinkItem } from "./components/LinkList";
export { DataList, type DataItem } from "./components/DataList";
export { RevealList, type RevealListProps } from "./components/RevealList";
export { RevealListItem, type RevealListItemProps } from "./components/RevealList";
export { Reveal, type RevealProps } from "./components/Reveal";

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
