import { Section, type SectionRhythm } from "../../layout/Section/Section";
import { Typography } from "../Typography/Typography";
import type { Entry, EntryGroup, EntryListProps } from "./types";
import { EntryItem } from "./EntryItem";
import { Segments } from "./Segments";

export type { EntryListProps } from "./types";

/* One sectioned list of ledger entries: intro, an optional lead entry,
   then the entry rows. Used by Projects (multi-group) and Notes (single
   list). HALVES lives here once instead of on every page. */
const HALVES =
  "grid grid-cols-halves gap-x-44 max-xl:grid-cols-fill";

export function EntryList({
  id,
  heading,
  intro,
  entries,
  compact = false,
  rhythm,
  lead,
  groups,
}: EntryListProps) {
  return (
    <Section id={id} heading={heading} rhythm={rhythm}>
      {intro ? (
        <p className="mb-16 max-w-measure">
          <Typography preset="body" as="span">
            {intro}
          </Typography>
        </p>
      ) : null}
      {groups ? (
        groups.map((g) => (
          <div key={g.group} className="mt-28 first-of-type:mt-8">
            <h3 className="mb-2">
              <Typography preset="small" fontVariant="mono" uppercase spaced tone="secondary" as="span">
                {g.group}
              </Typography>
            </h3>
            {g.intro ? (
              <p className="mb-8 max-w-measure">
                <Segments segments={g.intro} />
              </p>
            ) : null}
            {g.lead ? (
              <ol>
                <EntryItem entry={g.lead} />
              </ol>
            ) : null}
            <ol className={g.compact ? HALVES : undefined}>
              {g.entries.map((entry) => (
                <EntryItem key={entry.title} entry={entry} compact={g.compact} />
              ))}
            </ol>
          </div>
        ))
      ) : (
        <>
          {lead ? (
            <ol>
              <EntryItem entry={lead} />
            </ol>
          ) : null}
          <ol className={compact ? HALVES : undefined}>
            {(entries ?? []).map((entry) => (
              <EntryItem key={entry.title} entry={entry} compact={compact} />
            ))}
          </ol>
        </>
      )}
    </Section>
  );
}
