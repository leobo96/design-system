// Grouped link list: one canonical shape for every index list.
//
// Renders flat items via LinkList, or grouped items each inside an IndexSection.
// Applies the standard row classes (title preset, title layout, description,
// meta) unless a caller overrides them. Hrefs are passed fully formed by call
// sites, so this component owns presentation only, not URL construction.
import type { ReactNode } from "react";
import { type Role } from "../Typography/Typography";
import { LinkList } from "../LinkList";
import { IndexSection } from "../IndexSection";

export type GroupedLinkListItem = {
  href: string;
  label: ReactNode | string;
  description?: ReactNode | string;
  meta?: ReactNode | string;
  /** Extra classes on the <li>. */
  className?: string;
  /** Extra classes on the <a>. */
  aClassName?: string;
  /** Typography role for the title. Replaces titleClassName for type; layout
     classes still belong on titleClassName. */
  titlePreset?: Role;
  /** Extra classes on the title span (layout only — typography goes via titlePreset). */
  titleClassName?: string;
  /** Extra classes on the description span. */
  descriptionClassName?: string;
  /** Extra classes on the meta span. */
  metaClassName?: string;
};

export type GroupedLinkListGroup = {
  id: string;
  title: string;
  items: GroupedLinkListItem[];
};

export function GroupedLinkList({
  groups,
  items,
  variant = "default",
  className,
  titlePreset,
  titleClassName = "phone:w-sidebar",
  descriptionClassName = "text-text-secondary",
  metaClassName = "font-mono text-13 text-text-secondary",
}: {
  groups?: GroupedLinkListGroup[];
  items?: GroupedLinkListItem[];
  variant?: "default" | "card" | "tight";
  className?: string;
  titlePreset?: Role;
  titleClassName?: string;
  descriptionClassName?: string;
  metaClassName?: string;
}) {
  const apply = (item: GroupedLinkListItem) => ({
    ...item,
    titlePreset: item.titlePreset ?? titlePreset,
    titleClassName: item.titleClassName ?? titleClassName,
    descriptionClassName: item.descriptionClassName ?? descriptionClassName,
    metaClassName: item.metaClassName ?? metaClassName,
  });
  const renderItems = (list: GroupedLinkListItem[]) => (
    <LinkList items={list.map(apply)} variant={variant} className={className} />
  );
  if (groups) {
    return (
      <>
        {groups.map((g) => (
          <IndexSection key={g.id} id={g.id} title={g.title}>
            {renderItems(g.items)}
          </IndexSection>
        ))}
      </>
    );
  }
  return renderItems(items ?? []);
}
