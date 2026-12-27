// The language button (flag and caret) and the list it discloses. The list is
// fixed to the button, so a rail's clipping never cuts it, and opens upward
// when there is no room below. Options are links, so this is a disclosure and
// not a listbox.
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Flag } from "../Flag/Flag";
import { CONTROL_BOX } from "../IconButton/IconButton";

export type LanguageOption = {
  /** Language code, used for `lang`, `hrefLang` and the default flag (en, it). */
  code: string;
  /** The language's own name. */
  label: string;
  href?: string;
  flag?: ReactNode;
};

export type LanguageSwitchProps = {
  /** Accessible name of the button, e.g. "Language: English". */
  label: string;
  /** Code of the language on screen. */
  current: string;
  options: LanguageOption[];
  /** Called on a pick, with or without an `href`. */
  onSelect?: (code: string) => void;
};

const ROW =
  "box-border flex min-h-44 w-full cursor-pointer items-center gap-12 border-0 px-12 font-mono text-regular text-text-primary no-underline hover:bg-surface-card active:bg-surface-card";

export function LanguageSwitch({ label, current, options, onSelect }: LanguageSwitchProps) {
  const [place, setPlace] = useState<CSSProperties | null>(null);
  const open = place !== null;
  const wrap = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const close = () => setPlace(null);

  const toggle = () => {
    if (open || !button.current) return close();
    // Safari does not focus a clicked button: without it Esc and Tab away
    // never reach the switch.
    button.current.focus();
    const box = button.current.getBoundingClientRect();
    const height = options.length * 44 + 8;
    const left = Math.max(4, Math.min(box.left, window.innerWidth - 184));
    setPlace(box.bottom + height > window.innerHeight ? { left, bottom: window.innerHeight - box.top + 4 } : { left, top: box.bottom + 4 });
  };

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!wrap.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", outside, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", outside, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !open) return;
    // Keeps a surrounding menu dialog open.
    e.preventDefault();
    e.stopPropagation();
    close();
    button.current?.focus();
  };

  return (
    <span
      ref={wrap}
      className="inline-flex"
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (e.relatedTarget && !wrap.current?.contains(e.relatedTarget as Node)) close();
      }}
    >
      <button ref={button} type="button" aria-label={label} aria-expanded={open} aria-controls={id} className={CONTROL_BOX} onClick={toggle}>
        {options.find((o) => o.code === current)?.flag ?? <Flag code={current} />}
        <span aria-hidden="true">▾</span>
      </button>
      <ul id={id} hidden={!open} style={place ?? undefined} className="fixed z-50 m-0 w-sidebar-menu overflow-hidden rounded-8 border border-border-subtle bg-surface-page p-0">
        {options.map((o) => {
          const on = o.code === current;
          const look = `${ROW} ${on ? "bg-surface-card font-semibold" : "bg-transparent"}`;
          const body = (
            <>
              {o.flag ?? <Flag code={o.code} />}
              <span lang={o.code} className="flex-1 text-left">{o.label}</span>
              {on ? <span aria-hidden="true">✓</span> : null}
            </>
          );
          const pick = () => {
            close();
            // Without a page load the list is gone while focus is inside it.
            if (!o.href) button.current?.focus();
            onSelect?.(o.code);
          };
          return (
            <li key={o.code}>
              {o.href ? (
                <a href={o.href} hrefLang={o.code} aria-current={on ? "true" : undefined} className={look} onClick={pick}>{body}</a>
              ) : (
                <button type="button" aria-current={on ? "true" : undefined} className={look} onClick={pick}>{body}</button>
              )}
            </li>
          );
        })}
      </ul>
    </span>
  );
}
