export type InstallCommandProps = {
    /** The command to copy (e.g. `npm install @leobo96/design-system`). */
    command: string;
    /** Label shown while copied. Default: "copied". */
    copiedLabel?: string;
    /** Label shown normally. Default: "copy". */
    copyLabel?: string;
};
/**
 * Command line with a copy-to-clipboard button. The command renders in a
 * monospace box on a card surface; the button flips to "copied" for 1.4s
 * after a successful write. All look comes from theme.css tokens.
 */
export declare function InstallCommand({ command, copiedLabel, copyLabel, }: InstallCommandProps): import("react").JSX.Element;
//# sourceMappingURL=InstallCommand.d.ts.map