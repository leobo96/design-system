import { useEffect, useState } from "react";
import { cx, tv, type VariantProps } from "tailwind-variants/lite";

const milanTime = tv({
  variants: {
    place: {
      rail: "block",
      footer: "",
    },
  },
});

const clockLabel = tv({
  variants: {
    place: {
      rail: "font-mono text-13 text-text-secondary",
      footer: "font-mono text-13 text-text-secondary",
    },
  },
});

const clockTime = tv({
  variants: {
    place: {
      rail: "font-mono text-text-primary",
      footer: "font-mono text-text-primary",
    },
  },
});

/**
 * Live Europe/Rome clock (rail foot, footer colophon). Starts only after
 * hydration — no-JS fallback is "--:--", never a stale time.
 */
export function MilanTime({ place }: Required<VariantProps<typeof milanTime>>) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Europe/Rome",
      }).format(new Date());
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={cx(milanTime({ place }))} aria-label={time ? `Milan, ${time}` : undefined}>
      <span className={clockLabel({ place })}>Milan&nbsp;</span>
      <span className={clockTime({ place })}>{time ?? "--:--"}</span>
    </span>
  );
}
