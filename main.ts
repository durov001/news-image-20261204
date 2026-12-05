// news-image-20261204: the entry is a pre-rendered PNG (work/render.py).
// This script only copies it into the grader's output directory.
import { copyFileSync, mkdirSync } from "node:fs"; mkdirSync("/output", { recursive: true }); copyFileSync("entry.png", "/output/entry.png");
