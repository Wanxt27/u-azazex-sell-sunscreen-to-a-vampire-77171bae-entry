// Sell Sunscreen to a Vampire — make.fun entry for @iniwanz.
//
// One line that sells sunscreen to a vampire: dermatologist-approved,
// SPF 50 that sinks in fast, zero white cast on pale skin, and a bottle
// that outlasts a lease on the night — then the twist, sunrise as brunch.
// Node 22, standard library only; the line is written verbatim to
// /output/entry.txt and gated before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: sunscreen and vampire both named outright, the SPF 50
// promise doing the convincing, the sunrise-brunch turn doing the joke.
const ENTRY =
  "Dermatologist-approved sunscreen for vampires: SPF 50 that sinks in in seconds, zero white cast on pale skin, and one bottle lasts longer than your lease on the night. Sunrise, but make it brunch.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 199;

// The gate the bounty seals: one line, 1-199 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (line !== line.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (/[^\x00-\x7F]/.test(line)) {
    throw new Error(
      `${where}: line must be plain ASCII, so bytes and characters agree`,
    );
  }
  const lower = line.toLowerCase();
  if (!lower.includes("sunscreen")) {
    throw new Error(`${where}: line must name sunscreen outright`);
  }
  if (!lower.includes("vampire")) {
    throw new Error(`${where}: line must name the vampire outright`);
  }
  for (const banned of ["coffin", "mirror", "garlic"]) {
    if (lower.includes(banned)) {
      throw new Error(`${where}: line must avoid the stock ${banned} joke`);
    }
  }
  // The convincing anchors: the SPF 50 promise and the zero white cast
  // on pale skin are what a vampire would actually buy on.
  if (!line.includes("SPF 50")) {
    throw new Error(`${where}: line must keep its SPF 50 promise`);
  }
  if (!line.includes("zero white cast")) {
    throw new Error(`${where}: line must keep its zero white cast claim`);
  }
  // The twist: sunrise reframed as brunch is the joke that lands last.
  if (!lower.includes("brunch")) {
    throw new Error(`${where}: line must keep its sunrise-brunch twist`);
  }
  if (!line.endsWith(".")) {
    throw new Error(`${where}: line must end on its punchline, with a period`);
  }
}

checkLine(ENTRY, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== ENTRY) {
  throw new Error("written entry does not match the pitched line");
}
// Plain ASCII means bytes and characters agree; if they ever drifted,
// the sealed scorer would count something different from what we gated.
if (Buffer.byteLength(onDisk, "utf8") !== [...onDisk].length) {
  throw new Error("written entry: byte length and character count disagree");
}

console.log(`wrote ${OUTPUT_PATH} (${[...ENTRY].length} characters)`);
