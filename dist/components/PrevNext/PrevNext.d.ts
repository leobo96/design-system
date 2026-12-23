export type PrevNextItem = {
    label: string;
    href: string;
    mono?: boolean;
};
/**
 * Previous / next page links at the foot of a docs page. Renders nothing when
 * both are missing. Texts (`label`, `previousText`, `nextText`) come in already
 * translated; hrefs come in already resolved.
 */
export declare function PrevNext({ label, previousText, nextText, prev, next, }: {
    label: string;
    previousText: string;
    nextText: string;
    prev: PrevNextItem | null;
    next: PrevNextItem | null;
}): import("react").JSX.Element | null;
//# sourceMappingURL=PrevNext.d.ts.map