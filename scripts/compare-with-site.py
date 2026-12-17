#!/usr/bin/env python3
"""Compare every custom property of the core theme with the site's committed value.

  python3 compare-with-site.py <siteRepo> [commit]

Reads src/styles/marginalia.css, type.css and motion.css at the commit (default: the one
pinned in SOURCE.md) with `git show`, never from the working tree. Exits 1 if a
value differs or is missing.
"""
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
DECL = re.compile(r"(--[a-zA-Z0-9-]+):\s*([^;]+?);")


def norm(v: str) -> str:
    v = re.sub(r"/\*.*?\*/", "", v, flags=re.S)
    v = re.sub(r"\s+", " ", v).strip()
    return v.replace("( ", "(").replace(" )", ")")


def declared(text: str) -> dict[str, str]:
    """Custom properties in @theme and dark blocks, keyed by block + name."""
    out = {}
    for head, key in (("@theme static {", "light"), ('[data-theme="dark"] {', "dark")):
        for m in re.finditer(re.escape(head) + r"(.*?)\n\}", text, flags=re.S):
            for d in DECL.finditer(m[1]):
                out[f"{key}:{d[1]}"] = norm(d[2])
    return out


def main() -> int:
    if len(sys.argv) < 2:
        sys.exit("usage: compare-with-site.py <siteRepo> [commit]")
    repo = sys.argv[1]
    commit = sys.argv[2] if len(sys.argv) > 2 else re.search(r"\b[0-9a-f]{40}\b", (HERE / "SOURCE.md").read_text())[0]

    def show(name: str) -> str:
        return subprocess.check_output(["git", "-C", repo, "show", f"{commit}:src/styles/{name}"], text=True)

    site = {**declared(show("marginalia.css")), **declared(show("type.css")), **declared(show("motion.css"))}
    core = declared((HERE / "theme.css").read_text())
    bad = []
    for key, value in core.items():
        if key not in site:
            bad.append(f"{key}: missing in site at {commit[:7]}")
        elif site[key] != value:
            bad.append(f"{key}: core {value!r} != site {site[key]!r}")
    if bad:
        print("\n".join(bad))
        return 1
    print(f"{len(core)} core properties match the site at {commit[:7]}")
    return 0


sys.exit(main())
