#!/usr/bin/env python3
"""R-no-arbitrary-values: markup uses theme tokens or named utilities.

Fails on any Tailwind arbitrary value or variant (`text-[13px]`, `[grid-area:x]`,
`[&>span]:underline`, `max-w-[34em]`, `bg-black/[0.04]`) inside a string or
template literal in <srcDir>/**/*.ts(x). Add a token to `@theme static` in
the theme or a named `@utility` instead. Array syntax, generics and selectors such as `meta[name="x"]` sit
outside class strings or are not preceded by `-`, `:`, `/` or a space, so they pass.

  python3 check-no-arbitrary-values.py <srcDir> [--skip <file> ...]
"""
import re
import sys
from pathlib import Path

args = sys.argv[1:]
if not args or args[0].startswith("--"):
    sys.exit("usage: design-check-arbitrary <srcDir> [--skip <file> ...]")
ROOT = Path(args[0]).resolve()
SKIP = {"routeTree.gen.ts"}
rest = args[1:]
while rest:
    if rest[0] == "--skip" and len(rest) > 1:
        SKIP.add(rest[1])
        rest = rest[2:]
    else:
        sys.exit(f"unknown argument: {rest[0]}")
LITERAL = re.compile(r'"([^"\n]*)"|`([^`]*)`')
INTERPOLATION = re.compile(r"\$\{[^{}]*\}")
# A bracket that opens a class part: at the start of a token, after a variant
# colon, after a utility dash, or as an opacity modifier.
ARBITRARY = re.compile(r"(?:^|[:\-/!])\[[^\]\s]+\]")


def findings(path: Path) -> list[str]:
    text = path.read_text()
    out = []
    for m in LITERAL.finditer(text):
        body = INTERPOLATION.sub(" ", m[1] if m[1] is not None else m[2])
        for token in body.split():
            if ARBITRARY.search(token):
                line = text.count("\n", 0, m.start()) + 1
                out.append(f"{path.relative_to(ROOT)}:{line} {token}")
    return out


bad = []
for f in sorted(ROOT.rglob("*.ts*")):
    if f.name not in SKIP:
        bad += findings(f)

if bad:
    print("\n".join(bad))
    print(f"R-no-arbitrary-values: {len(bad)} arbitrary value(s); use a theme token or a named @utility")
    sys.exit(1)
print("No arbitrary values in class strings")
