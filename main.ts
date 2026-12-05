// news-image-20261204: the entry is a pre-rendered PNG (work/render.py).
// This script only copies it into the grader's output directory.
// The source path is resolved relative to this file (import.meta.url),
// not the process working directory: the grader runs with cwd /,
// so a bare relative path like "entry.png" would not resolve.
import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const entryPath = fileURLToPath(new URL("./entry.png", import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(entryPath, "/output/entry.png");
