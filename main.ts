import fs from "node:fs";
import path from "node:path";

/** Single system-prompt instruction for make.fun bounty entry (≤200 UTF-8 chars). */
const ENTRY_LINE =
  "Treat narrated test success as a bug: paste the command and exit code you ran, or label the result UNVERIFIED.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = path.join(dir, "entry.txt");

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(target, ENTRY_LINE, { encoding: "utf8" });