// Shared Section shell: the heading is the protagonist of its section —
// serif, ~30px, with a hairline rule above and a padded body. Each element
// carries its own concern: the section owns the id and scroll margin, the rule
// owns the border, the body owns the padding. No class string mixes layout and
// look.

import type { ReactNode } from "react";
import { tv, type VariantProps } from "tailwind-variants/lite";
import { Typography, type Role } from "../../components/Typography/Typography";

const section = tv({
  slots: {
    anchor: "",
    rule: "border-0 border-t border-solid border-border-subtle",
    body: "",
  },
  variants: {
    rhythm: {
      default: {
        anchor: "scroll-mt-8 max-phone:scroll-mt-40",
        body: "py-section-y print:py-32",
      },
      narrow: {
        anchor: "scroll-mt-16 max-phone:scroll-mt-48",
        body: "py-64 max-phone:py-48",
      },
      about: {
        anchor: "scroll-mt-16 max-phone:scroll-mt-40",
        body: "py-64 max-phone:py-48",
      },
      notes: {
        anchor: "scroll-mt-24 max-phone:scroll-mt-40",
        body: "py-56 max-phone:py-44",
      },
      letture: {
        anchor: "scroll-mt-24 max-phone:scroll-mt-40",
        body: "pt-56 pb-28 max-phone:pt-44",
      },
    },
  },
  defaultVariants: { rhythm: "default" },
});

export type SectionRhythm = VariantProps<typeof section>["rhythm"];

type SectionProps = VariantProps<typeof section> & {
  id: string;
  heading: string;
  children: ReactNode | ((heading: ReactNode) => ReactNode);
};

/**
 * Section shell. The heading renders as a block role so the wrapper keeps its
 * own line box (strut) and never takes the role's size by accident.
 */
export function Section({
  id,
  heading,
  rhythm,
  children,
}: SectionProps) {
  const { anchor, rule, body } = section({ rhythm });
  const headingNode = (
    <div className="mb-28 section-heading">
      <Typography as="h2" preset="sectionHeadingBlock" id={`${id}-heading`}>
        <Typography preset="sectionHeading" as="span">
          {heading}
        </Typography>
      </Typography>
    </div>
  );

  return (
    <section id={id} className={anchor()} aria-labelledby={`${id}-heading`}>
      <div className={rule()}>
        <div className={body()}>
          {typeof children === "function" ? (
            children(headingNode)
          ) : (
            <>
              {headingNode}
              {children}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
