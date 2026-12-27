/** `level` 3 and up is indented under the heading before it. */
export type Heading = {
    id: string;
    title: string;
    level?: number;
};
/**
 * In-page table of contents with native hash links. The active item follows
 * scroll (IntersectionObserver); a clicked item wins for one second, because
 * the last short section can never reach the top. `rail` is a titled nav,
 * `dropdown` a collapsible one; where each shows (breakpoint, width, sticky
 * offset) is the caller's wrapper. Renders nothing under two headings.
 */
export declare function OnThisPage({ label, headings, variant, }: {
    label: string;
    headings: Heading[];
    variant: "rail" | "dropdown";
}): import("react").JSX.Element | null;
//# sourceMappingURL=OnThisPage.d.ts.map