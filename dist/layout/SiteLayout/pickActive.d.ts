export type SectionPosition = {
    id: string;
    /** Section top, relative to the viewport. */
    top: number;
    /** A section is current once its top reaches this line. */
    limit: number;
};
/**
 * The current section: the last one (in page order) whose top reached its
 * line. Sections side by side share a top: the first wins, unless the address
 * names another of them.
 */
export declare function pickActive(sections: readonly SectionPosition[], hash: string, fallback: string): string;
//# sourceMappingURL=pickActive.d.ts.map