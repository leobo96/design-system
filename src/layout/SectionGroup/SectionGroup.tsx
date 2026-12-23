// Section group: a labelled group heading followed by entries.
// Used by the site's Entries (Notes / Projects) and Stack (tool categories)
// sections. The label renders with the `groupLabel` typography role.

import type { ReactNode } from "react";
import { cx } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography";

type SectionGroupProps = {
  label: string;
  /** Extra classes on the heading h3. */
  headingClassName?: string;
  children: ReactNode;
};

export function SectionGroup({
  label,
  headingClassName,
  children,
}: SectionGroupProps) {
  return (
    <div className="mt-28 first-of-type:mt-8">
      <h3 className={cx("mb-2", headingClassName)}>
        <Typography preset="regular" uppercase as="span">
          {label}
        </Typography>
      </h3>
      {children}
    </div>
  );
}
