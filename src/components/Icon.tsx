// General icon component keyed by `id`. Each supported icon is a mono glyph in
// an inline-block box, so no underline runs through it.
const ICONS: Record<string, string> = {
  external: "↗",
};

type IconProps = {
  /** Which icon to render. Supported: `external`. */
  id: string;
};

export function Icon({ id }: IconProps) {
  const glyph = ICONS[id];
  if (!glyph) return null;
  return (
    <span
      className="inline-block"
      aria-hidden="true"
    >
      {glyph}
    </span>
  );
}
