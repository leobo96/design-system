// Rail: the fixed side rail with its collapse toggle and overflow cue.
// Content arrives through the head, children and foot slots; the collapsed
// state is controlled by the caller (useRail). Consumers import
// @leobo96/design-system/rail.css after theme.css.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "tailwind-variants/lite";

export type RailLabels = {
  aside: string;
  collapse: string;
  expand: string;
  collapseLong: string;
  expandLong: string;
  more: string;
  moreLong: string;
};

const LABELS: RailLabels = {
  aside: "Sidebar",
  collapse: "Collapse",
  expand: "Expand",
  collapseLong: "Collapse sidebar",
  expandLong: "Expand sidebar",
  more: "More",
  moreLong: "Show more in sidebar",
};

export type RailProps = {
  /** `right` (default) is the fixed rail of a landing page; `left` the docs column. */
  side?: "left" | "right";
  expanded?: boolean;
  /** Without it there is no collapse toggle. A left rail never has one. */
  onToggle?: () => void;
  labels?: Partial<RailLabels>;
  /** Sits beside the collapse toggle. */
  head: ReactNode;
  /** Collapsible body: hidden and inert when the rail is collapsed. */
  children: ReactNode;
  /** Bottom block, kept when collapsed: theme, language, profile links. */
  foot?: ReactNode;
  /** Element inside the rail that takes focus after "Show more". */
  endFocusSelector?: string;
};

const RAIL_TOGGLE_WRAP =
  "hidden js:inline-grid print:hidden! h-44 min-w-44 flex-none rail-collapsed:min-w-56";
const RAIL_TOGGLE_LOOK =
  "cursor-pointer border-0 border-l border-dotted border-border-subtle bg-transparent transition-colors duration-hover ease-out rail-collapsed:border-t rail-collapsed:border-l-0 font-mono text-small tracking-20 whitespace-nowrap text-text-secondary hover:text-accent-text-small";
const RAIL_TOGGLE_INNER =
  "flex h-full items-center justify-center rail-collapsed:justify-start gap-4 py-0 pr-2 pl-12 rail-collapsed:p-0";
const RAIL_BOX_LAYOUT =
  "fixed top-0 left-rail-left z-40 grid h-(--size-rail-height) w-(--size-rail-width) max-rail:hidden print:hidden!";
const RAIL_BOX_TRANSITION = "transition-rail-box duration-280 ease-out";
const RAIL_SCROLLER =
  "font-mono text-regular rail-compact:text-small overflow-x-hidden overflow-y-auto overscroll-contain rail-short:scroll-pb-64 rail-short:scrollbar-thin rail-short:scrollbar-thumb-scrollbar-thumb rail-short:scrollbar-track-transparent";
const RAIL_ROW =
  "box-border flex min-h-full flex-col justify-start gap-40 px-4 pt-56 pb-32 *:shrink-0 rail-collapsed:items-start rail-collapsed:justify-start rail-479:gap-8 rail-479:pt-8 rail-479:pb-4 rail-640:gap-8 rail-640:pt-12 rail-640:pb-8 rail-850:gap-28 rail-850:pt-32 rail-850:pb-20 rail-short:gap-16 rail-short:pt-16 rail-short:pb-12";
const RAIL_HEAD =
  "flex items-start justify-between gap-8 rail-collapsed:flex-col rail-collapsed:gap-12 rail-short:rail-collapsed:gap-8";
const RAIL_BODY =
  "flex flex-col gap-(--spacing-rail-stack) *:shrink-0 rail-collapsed:hidden rail-479:gap-8 rail-640:gap-8 rail-850:gap-24 rail-short:gap-16";
const RAIL_FOOT_PLACE =
  "mt-auto rail-short:sticky rail-short:bottom-12 rail-short:z-2 rail-640:bottom-8 rail-479:bottom-4";
const RAIL_FOOT_LOOK =
  "border-0 border-t border-dotted border-border-subtle rail-short:bg-surface-page";
const RAIL_FOOT_ROW =
  "relative flex flex-col gap-8 pt-16 rail-collapsed:items-start rail-479:pt-4 rail-640:pt-8 rail-640:pb-0 rail-850:gap-12 rail-850:pt-12 rail-short:flex-row rail-short:items-center rail-short:gap-8 rail-short:pt-8 rail-short:pb-2 rail-short:rail-collapsed:flex-col rail-short:rail-collapsed:items-start rail-short:rail-collapsed:gap-8";
const RAIL_CUE_PLACE =
  "absolute right-0 bottom-full z-3 mb-2 min-h-44 min-w-44";
const RAIL_CUE_LOOK =
  "font-mono text-small uppercase tracking-140 whitespace-nowrap text-text-secondary hover:text-accent-text-small cursor-pointer border-0 bg-transparent bg-linear-to-t from-surface-page from-(length:--size-cue-plate) to-transparent to-(length:--size-cue-plate) transition-colors duration-hover ease-out";
const RAIL_CUE_INNER = "flex h-full items-end pt-0 pr-0 pb-4 pl-12";
const RAIL_CUE_LABEL_LOOK =
  "rail-438:border-0 rail-438:border-t rail-438:border-dotted rail-438:border-border-subtle";
const RAIL_CUE_LABEL_PAD = "block rail-438:pt-4";

export function Rail({
  side = "right",
  expanded = true,
  labels,
  onToggle,
  head,
  children,
  foot,
  endFocusSelector = "#rail-body a",
}: RailProps) {
  const text = { ...LABELS, ...labels };
  const railRef = useRef<HTMLElement>(null);
  const [railAtEnd, setRailAtEnd] = useState(false);
  const syncRailEnd = () => {
    const rail = railRef.current;
    if (rail) {
      setRailAtEnd(rail.scrollTop + rail.clientHeight >= rail.scrollHeight - 2);
    }
  };
  useEffect(() => {
    syncRailEnd();
    window.addEventListener("resize", syncRailEnd);
    return () => window.removeEventListener("resize", syncRailEnd);
  }, [expanded]);
  const showRailEnd = () => {
    const rail = railRef.current;
    if (!rail) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rail.scrollTo({
      top: rail.scrollHeight,
      behavior: reduced ? "auto" : "smooth",
    });
    // The last match: links can each sit in their own list item.
    const ends = rail.querySelectorAll<HTMLElement>(endFocusSelector);
    ends[ends.length - 1]?.focus({ preventScroll: true });
  };
  if (side === "left") {
    return (
      <div className="hidden w-sidebar shrink-0 border-0 border-r border-solid border-border-subtle rail:block print:hidden!">
        <aside aria-label={text.aside} className="sticky top-0 box-border flex h-screen flex-col gap-24 pt-32 pr-24">
          {head}
          {/* Only the body scrolls, so brand and controls stay in view. */}
          <div data-rail-scroll className="flex min-h-0 flex-1 flex-col gap-24 overflow-y-auto overscroll-contain pb-32">
            {children}
            {foot}
          </div>
        </aside>
      </div>
    );
  }
  return (
    <div className={cx(RAIL_BOX_LAYOUT, RAIL_BOX_TRANSITION)}>
      <aside
        className={cx(RAIL_SCROLLER)}
        aria-label={text.aside}
        ref={railRef}
        onScroll={syncRailEnd}
      >
        <div className={RAIL_ROW}>
          <div className={RAIL_HEAD}>
            {head}
            {onToggle ? <span className={RAIL_TOGGLE_WRAP}>
              <button
                type="button"
                className={cx(RAIL_TOGGLE_LOOK)}
                aria-expanded={expanded}
                aria-controls="rail-body"
                aria-label={expanded ? text.collapseLong : text.expandLong}
                title={expanded ? text.collapseLong : text.expandLong}
                onClick={onToggle}
              >
                <span className={RAIL_TOGGLE_INNER}>
                  {/* Both words are drawn and CSS picks one, so a stored
                      collapse reads right before hydration. */}
                  <span aria-hidden="true">
                    <span className="rail-collapsed:hidden">{text.collapse}</span>
                    <span className="hidden rail-collapsed:inline">{text.expand}</span>
                  </span>
                  <span className={cx("-translate-y-2 font-serif text-body italic leading-(--text-small--line-height)")} aria-hidden="true">
                    <span className="rail-collapsed:hidden">›</span>
                    <span className="hidden rail-collapsed:inline">‹</span>
                  </span>
                </span>
              </button>
            </span> : null}
          </div>

          <div
            className={RAIL_BODY}
            id="rail-body"
            inert={!expanded}
            aria-hidden={!expanded || undefined}
          >
            {children}
          </div>

          {foot ? (
          <div className={RAIL_FOOT_PLACE}>
            <div className={RAIL_FOOT_LOOK}>
              <div className={RAIL_FOOT_ROW}>
                <span
                  className={cx(
                    RAIL_CUE_PLACE,
                    railAtEnd
                      ? "hidden rail-collapsed:hidden!"
                      : "hidden rail-438:js:inline-grid rail-collapsed:hidden!",
                  )}
                >
                  <button
                    type="button"
                    className={cx(RAIL_CUE_LOOK)}
                    aria-label={text.moreLong}
                    onClick={showRailEnd}
                  >
                    <span className={RAIL_CUE_INNER}>
                      <span
                        className={RAIL_CUE_LABEL_LOOK}
                        aria-hidden="true"
                      >
                        <span className={RAIL_CUE_LABEL_PAD}>
                          {text.more} ↓
                        </span>
                      </span>
                    </span>
                  </button>
                </span>
                {foot}
              </div>
            </div>
          </div>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
