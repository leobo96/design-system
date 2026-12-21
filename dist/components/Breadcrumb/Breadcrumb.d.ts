export type Crumb = {
    title: string;
    href?: string;
};
/**
 * Breadcrumb trail. Links are plain anchors with a 44px target; the last crumb
 * without an href is the current page. `label` is the nav's accessible name,
 * passed in already translated.
 */
export declare function Breadcrumb({ label, crumbs }: {
    label: string;
    crumbs: Crumb[];
}): import("react").JSX.Element;
//# sourceMappingURL=Breadcrumb.d.ts.map