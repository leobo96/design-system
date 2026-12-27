// A landing page's frame: the 760px column and, from 1024px, the place of the
// rail on its right. The rail itself is fixed; collapsed, the column keeps its
// width and stays centred. Needs rail.css.
import type { ReactNode } from "react";

export type LandingFrameProps = {
  /** The column: main and footer. */
  children: ReactNode;
  /** A `<Rail>`. */
  rail: ReactNode;
};

export function LandingFrame({ children, rail }: LandingFrameProps) {
  return (
    <div className="rail:grid rail:grid-cols-page rail:justify-center rail:gap-x-(--spacing-page-gap)">
      {/* First in the tab order, as the header is on a phone; drawn on the right. */}
      <div className="rail:order-2">{rail}</div>
      <div className="mx-auto w-full min-w-0 max-w-column px-20 phone:px-32 rail:order-1 rail:px-0">{children}</div>
    </div>
  );
}
