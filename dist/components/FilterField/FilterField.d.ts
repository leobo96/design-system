export type FilterFieldProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    /** Accessible name of the clear button. */
    clearLabel: string;
};
/** A labelled search field that filters the page; Esc or the × empties it. */
export declare function FilterField({ label, value, onChange, clearLabel }: FilterFieldProps): import("react").JSX.Element;
//# sourceMappingURL=FilterField.d.ts.map