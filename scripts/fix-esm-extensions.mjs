// Post-process dist/*.js to append .js to extensionless relative imports
// (ESNext output from tsc keeps extensionless paths; Node ESM needs explicit .js)
import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, extname, dirname } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");

const EXT_RE = /((?:from|import)\s*\(?\s*["'])(\.[^"']+)(["'])/g;

function walk(dir, cb) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, cb);
    else cb(p);
  }
}

function fix(file) {
  if (!file.endsWith(".js")) return;
  let src = readFileSync(file, "utf8");
  let changed = false;
  const out = src.replace(EXT_RE, (m, pre, spec, post) => {
    // Don't touch URLs or already-extended specifiers
    if (spec.includes("?")) return m;
    if (/\.(js|json|mjs|cjs|node)$/.test(spec)) return m;
    changed = true;
    return pre + spec + ".js" + post;
  });
  if (changed) writeFileSync(file, out);
}

walk(DIST, fix);
console.log("ESM extensions fixed");
