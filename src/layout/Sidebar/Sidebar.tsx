import { tv } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography";

export type SidebarItem = { label: string; href: string; mono?: boolean };
export type SidebarGroup = { id: string; title: string; items: SidebarItem[] };

const link = tv({
  base: "flex min-h-44 items-center border-l-2 px-12 text-16 no-underline",
  variants: {
    mono: { true: "font-mono text-14" },
    current: {
      true: "border-accent-text-small font-semibold text-accent-text-small",
      false: "border-border-subtle text-text-primary",
    },
  },
});

/**
 * Grouped docs navigation. Each group is a <details>; the group holding the
 * current page (or a group of one item) starts open. `label`, group titles and
 * item labels come in already translated; hrefs already resolved. `current` is
 * the href of the current page.
 */
export function Sidebar({
  label,
  groups,
  current,
}: {
  label: string;
  groups: SidebarGroup[];
  current: string;
}) {
  return (
    <nav aria-label={label} className="flex flex-col gap-16">
      {groups.map((g) => (
        <details key={g.id} open={g.items.some((i) => i.href === current) || g.items.length < 2}>
          <summary className="flex min-h-44 cursor-pointer items-center">
            <Typography preset="groupLabel" fontVariant="mono" as="span">
              {g.title}
            </Typography>
          </summary>
          <ul className="flex flex-col">
            {g.items.map((i) => {
              const on = i.href === current;
              return (
                <li key={i.href}>
                  <a
                    href={i.href}
                    aria-current={on ? "page" : undefined}
                    className={link({ mono: i.mono, current: on })}
                  >
                    {i.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </details>
      ))}
    </nav>
  );
}
