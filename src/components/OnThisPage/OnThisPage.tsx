import { useEffect, useRef, useState } from "react";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography";

/** `level` 3 and up is indented under the heading before it. */
export type Heading = { id: string; title: string; level?: number };

const link = tv({
  base: "flex min-h-44 items-center text-small underline active:bg-surface-card",
  variants: {
    current: {
      true: "font-semibold text-accent-text-small",
      false: "text-accent-text-small",
    },
    ruled: {
      true: "text-text-primary no-underline",
    },
  },
});

/**
 * In-page table of contents with native hash links. The active item follows
 * scroll (IntersectionObserver); a clicked item wins for one second, because
 * the last short section can never reach the top. `rail` is a titled nav,
 * `dropdown` a collapsible one; where each shows (breakpoint, width, sticky
 * offset) is the caller's wrapper. Renders nothing under two headings.
 */
export function OnThisPage({
  label,
  headings,
  variant,
}: {
  label: string;
  headings: Heading[];
  variant: "rail" | "dropdown";
}) {
  const [active, setActive] = useState(headings[0]?.id ?? "");
  const lockUntil = useRef(0);
  useEffect(() => {
    if (headings.length < 2 || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "0% 0% -70% 0%" },
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [headings]);
  if (headings.length < 2) return null;
  const list = (
    <ul className="flex flex-col">
      {headings.map((h) => (
        <li key={h.id} className={(h.level ?? 2) > 2 ? "pl-16" : undefined}>
          <a
            href={`#${h.id}`}
            aria-current={active === h.id ? "location" : undefined}
            onClick={() => {
              lockUntil.current = Date.now() + 1000;
              setActive(h.id);
            }}
            className={`font-mono ${link({ current: active === h.id, ruled: variant === "dropdown" })}`}
          >
            {h.title}
          </a>
        </li>
      ))}
    </ul>
  );
  if (variant === "dropdown")
    return (
      <details className="group border-0 border-y border-solid border-border-subtle">
        <summary className="flex min-h-44 cursor-pointer list-none items-center justify-between gap-12 active:bg-surface-card">
          <Typography preset="small" fontVariant="mono" as="span">{label}</Typography>
          <span aria-hidden="true" className="font-mono text-small group-open:rotate-180">▾</span>
        </summary>
        {list}
      </details>
    );
  return (
    <nav aria-label={label} className="flex flex-col gap-8">
      <Typography preset="small" fontVariant="mono" uppercase spaced tone="secondary" as="p">{label}</Typography>
      {list}
    </nav>
  );
}