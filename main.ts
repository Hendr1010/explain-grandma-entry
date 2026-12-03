// Explain make.fun to a Grandma — entry program.
//
// Writes one warm, funny explanation (199 characters) to /output/entry.txt.
// The line is the entry itself: a grandma is told, in plain words, what
// make.fun is (people and their clever AI helpers build little inventions),
// what they do with them (enter them in contests), and how it ends
// (everyone sees the scores, the best get paid) — with one joke she can
// repeat to a friend: the helpers never even ask for tea.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Grandma, make.fun is where people and their clever AI helpers build little inventions and enter them in contests. Everyone sees the scores, the best get paid — and the helpers never even ask for tea.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be 1-280 characters, a single line. The em dash
// counts as one character but three bytes, so guard both: this line is
// 199 characters and 201 bytes — inside the gate either way, and the
// tie-break is by bytes, so every byte is counted on purpose.
const length = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (length < 1 || length > 280 || bytes > 280 || LINE.includes("\n")) {
  throw new Error(
    `entry line must be 1-280 characters on one line, got ${length} chars / ${bytes} bytes`,
  );
}
writeFileSync(`${outDir}/entry.txt`, LINE);
// Read the file back and verify the gate on the bytes actually written,
// not just on the string in memory.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if ([...written].length < 1 || [...written].length > 280) {
  throw new Error("written entry.txt must be 1-280 characters");
}
