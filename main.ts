// Your Job in 2027: The Sharpest Line
// Writes a single line — a prediction/roast about what AI does to one
// specific job by 2027 — to /output/entry.txt.
//
// The line: an AI lifeguard that detects a drowning swimmer in 0.4 seconds
// and still reaches for the paperwork first. Filing an incident report is a
// real lifeguard duty; the joke is that the machine files it before the
// rescue. One sentence, one beat, no setup, no second joke.
//
// Safety: this program only ever writes /output/entry.txt. It never deletes
// /output or anything inside it, so it is safe under a read-only working
// directory (the sandbox mounts /output separately).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027 the AI lifeguard will spot you drowning in 0.4 seconds, then file the incident report before throwing you the ring.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist (the sandbox mounts it); keep going.
}

try {
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error("failed to write /output/entry.txt:", err);
  process.exit(1);
}
