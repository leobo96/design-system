/**
 * The current section: the last one (in page order) whose top reached its
 * line. Sections side by side share a top: the first wins, unless the address
 * names another of them.
 */
export function pickActive(sections, hash, fallback) {
    const reached = sections.filter((s) => s.top <= s.limit);
    const last = reached.at(-1);
    if (!last)
        return fallback;
    const tied = reached.filter((s) => Math.abs(s.top - last.top) < 2);
    return (tied.find((s) => `#${s.id}` === hash) ?? tied[0]).id;
}
//# sourceMappingURL=pickActive.js.map