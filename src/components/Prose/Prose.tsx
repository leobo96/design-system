// Rendered markdown (skill bodies, concepts, resources, changelog, entries).
// Element rules live in the shared theme.css (@utility prose-doc); this
// component only forwards them so call sites use a component, not a class.

import type { ComponentPropsWithRef } from "react";

export type ProseProps = ComponentPropsWithRef<"div">;

export function Prose({ className, ...props }: ProseProps) {
  return <div className={`prose-doc ${className ?? ""}`.trim()} {...props} />;
}