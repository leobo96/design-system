import { useId, useRef } from "react";

export type FilterFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Accessible name of the clear button. */
  clearLabel: string;
};

/** A labelled search field that filters the page; Esc or the × empties it. */
export function FilterField({ label, value, onChange, clearLabel }: FilterFieldProps) {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-col gap-8">
      <label htmlFor={id} className="font-mono text-small text-text-secondary">{label}</label>
      <div className="relative">
        <input
          ref={field}
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && value) {
              e.preventDefault();
              onChange("");
            }
          }}
          className="search-clearless box-border h-48 w-full rounded-8 border border-text-secondary bg-transparent pr-48 pl-12 font-mono text-body text-text-primary"
        />
        {value ? (
          <button
            type="button"
            aria-label={clearLabel}
            onClick={() => {
              onChange("");
              field.current?.focus();
            }}
            className="absolute top-2 right-2 h-44 w-44 cursor-pointer rounded-8 border-0 bg-transparent font-mono text-body text-text-secondary active:bg-surface-card"
          >
            ×
          </button>
        ) : null}
      </div>
    </div>
  );
}
