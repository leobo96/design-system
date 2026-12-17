#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../scripts/sync-design-tokens.py", import.meta.url));
const r = spawnSync("python3", [script, ...process.argv.slice(2)], { stdio: "inherit" });
process.exit(r.status ?? 1);
