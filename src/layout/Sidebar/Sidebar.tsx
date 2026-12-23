import { tv } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography";

export type SidebarItem = { label: string; href: string; mono?: boolean };
export type SidebarGroup = { id: string; title: string; items: SidebarItem[] };

const link = tv({
  base: "flex min-h-44 items-center border-l-2 px-12 no-underline",
  variants: {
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
          <summary className="flex min-h-44 cursor-pointer items-center text-small tracking-120 text-text-secondary">
            <Typography preset="small" uppercase fontVariant="mono" tone="inherit" as="span">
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
                    className={link({ current: on })}
                  >
                    <Typography preset="regular" fontVariant={i.mono ? "mono" : "inherit"} tone="inherit" as="span">
                      {i.label}
                    </Typography>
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