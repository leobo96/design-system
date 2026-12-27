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
        body: "py-section-y",
      },
      about: {
        anchor: "scroll-mt-16 max-phone:scroll-mt-40",
        body: "py-section-y",
      },
      notes: {
        anchor: "scroll-mt-24 max-phone:scroll-mt-40",
        body: "py-section-y",
      },
      // No rule: the space separates. Takes an `intro`.
      plain: {
        anchor: "scroll-mt-16 max-phone:scroll-mt-40",
        rule: "border-t-0",
        body: "pt-section-y",
      },
      letture: {
        anchor: "scroll-mt-24 max-phone:scroll-mt-40",
        body: "pt-section-y pb-64",
      },
    },
  },
  defaultVariants: { rhythm: "default" },
});

export type SectionRhythm = VariantProps<typeof section>["rhythm"];

type SectionProps = VariantProps<typeof section> & {
  id: string;
  heading: string;
  /** One line under the heading (`plain` rhythm). */
  intro?: string;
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
  intro,
  children,
}: SectionProps) {
  const { anchor, rule, body } = section({ rhythm });
  const headingNode = (
    <div className={rhythm === "plain" ? "mb-32 section-heading" : "mb-56 section-heading max-phone:mb-32"}>
      <Typography as="h2" preset="sectionHeading" id={`${id}-heading`}>
        <Typography preset="sectionHeading" as="span">
          {heading}
        </Typography>
      </Typography>
      {intro ? (
        <div className="mt-16">
          <Typography preset="body" tone="secondary">{intro}</Typography>
        </div>
      ) : null}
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
