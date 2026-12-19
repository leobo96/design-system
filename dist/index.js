// Shared component library for @leobo96/design-system.
// Every component uses only theme.css tokens — nothing from SITE-ONLY.md.
// Sites import what they need and add their own extensions on top.
export { Typography } from "./components/Typography";
export { Section } from "./components/Section";
export { CodeBlock } from "./components/CodeBlock";
export { SkipLink } from "./components/SkipLink";
export { Chip } from "./components/Chip";
export { ExternalLink } from "./components/ExternalLink";
export { Button } from "./components/Button";
export { Icon } from "./components/Icon";
export { MilanTime } from "./components/MilanTime";
export { SignatureRule } from "./components/SignatureRule";
export { LinkRow } from "./components/LinkRow";
export { IndexSection } from "./components/IndexSection";
export { SectionGroup } from "./components/SectionGroup";
export { PageFooter } from "./components/PageFooter";
export { ThemeToggle } from "./components/ThemeToggle";
export { InstallCommand } from "./components/InstallCommand";
export { FallbackNote } from "./components/FallbackNote";
export { LinkList } from "./components/LinkList";
export { DataList } from "./components/DataList";
export { RevealList } from "./components/RevealList";
export { RevealListItem } from "./components/RevealList";
export { Reveal } from "./components/Reveal";
// Motion primitives (variants, durations, easing, motionReduced, useReveal).
// Callers apply them to their own motion elements — no element is extracted here.
// The `motion` library itself is NOT re-exported; design-system owns it as a
// dependency and exposes motion-backed components instead.
export { MOTION_DURATION, MOTION_EASE, HERO_STAGGER_CHILDREN, heroContainer, heroChild, revealRow, motionReduced, useReveal, } from "./lib/motion";
//# sourceMappingURL=index.js.map