// Grouped link list: one canonical shape for every index list.
//
// Renders flat items via LinkList, or grouped items each inside an IndexSection.
// Applies the standard row classes (title preset, title layout, description,
// meta) unless a caller overrides them. Hrefs are passed fully formed by call
// sites, so this component owns presentation only, not URL construction.
import type { ReactNode } from "react";
import { LinkList } from "../LinkList/LinkList";
import { IndexSection } from "../IndexSection/IndexSection";
import { Typography, type Role } from "../Typography/Typography";

export type GroupedLinkListItem = {
  href: string;
  label: ReactNode | string;
  description?: ReactNode | string;
  meta?: ReactNode | string;
  /** Typography role for the title. */
  titlePreset?: Role;
  /** Extra classes on the title span. */
  titleClassName?: string;
  /** Extra classes on the description span. */
  descriptionClassName?: string;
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
  titlePreset,
  titleClassName = "phone:w-(--size-sidebar-width)",
  descriptionClassName = "text-text-secondary",
}: {
  groups?: GroupedLinkListGroup[];
  items?: GroupedLinkListItem[];
  variant?: "default" | "card" | "tight";
  titlePreset?: Role;
  titleClassName?: string;
  descriptionClassName?: string;
}) {
  const apply = (item: GroupedLinkListItem) => ({
    ...item,
    titlePreset: item.titlePreset ?? titlePreset,
    titleClassName: item.titleClassName ?? titleClassName,
    descriptionClassName: item.descriptionClassName ?? descriptionClassName,
  });
  const renderItems = (list: GroupedLinkListItem[]) => (
    <LinkList items={list.map(apply)} variant={variant} />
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