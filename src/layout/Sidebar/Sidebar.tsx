import { tv } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography";

export type SidebarItem = { label: string; href: string; mono?: boolean; sections?: SidebarGroup[] };
export type SidebarGroup = { id: string; title: string; items: SidebarItem[] };

const link = tv({
  base: "flex min-h-44 items-center border-l-2 px-12 py-4 no-underline",
  variants: {
    current: {
      true: "rounded-r-8 border-accent-text-small bg-surface-card font-semibold",
      false: "border-border-subtle hover:rounded-r-8 hover:bg-surface-card",
    },
  },
});

function Rows({ items, current }: { items: SidebarItem[]; current: string }) {
  return (
    <ul className="flex flex-col">
      {items.map((i) => {
        const on = i.href === current;
        return (
          <li key={i.href}>
            <a href={i.href} aria-current={on ? "page" : undefined} className={link({ current: on })}>
              <Typography preset="regular" fontVariant={i.mono ? "mono" : "inherit"} as="span">
                {i.label}
              </Typography>
            </a>
            {i.sections ? (
              <div className="flex flex-col gap-16 py-16 pl-16">
                {i.sections.map((part) => (
                  <div key={part.id} data-group-part={part.id} className="flex flex-col gap-8">
                    {part.items.length === 1 && part.items[0].label === part.title ? null : (
                      <Typography preset="small" fontVariant="mono" tone="secondary" uppercase spaced as="p">
                        {part.title}
                      </Typography>
                    )}
                    <Rows items={part.items} current={current} />
                  </div>
                ))}
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Docs navigation: every group open under its heading, as docs sidebars do. A
 * row may carry `sections`, shown under it. `label`, titles and item labels
 * come in already translated; hrefs already resolved. `current` is the href of
 * the current page.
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
    <nav aria-label={label} className="flex flex-col gap-32">
      {groups.map((g) => (
        <div key={g.id} data-group={g.id} className="flex flex-col gap-8">
          <Typography preset="small" fontVariant="mono" weight="semibold" uppercase spaced as="p">
            {g.title}
          </Typography>
          <Rows items={g.items} current={current} />
        </div>
      ))}
    </nav>
  );
}
