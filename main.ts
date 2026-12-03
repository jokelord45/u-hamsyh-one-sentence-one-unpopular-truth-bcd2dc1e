// One Sentence, One Unpopular Truth — one-line entry.
// Writes exactly one sentence to /output/entry.txt.
// Node 22 stdlib only. No deps, no network, no secrets.
//
// REVISION (second pass, genuine change from the draft): the draft read
// "Everyone says they hate the algorithm, but they only hate it on the
// days it shows them exactly who they really are." Two tightens:
//   - "says" -> "claims": "claims" accuses the speaker of performing the
//     hatred, which is the unpopular part — people don't just dislike the
//     algorithm, they advertise disliking it while scrolling for hours.
//   - dropped "exactly": the sentence lands harder without the adverb;
//     "shows them who they really are" is already the whole sting, and
//     the shorter line is easier to repeat from memory.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Everyone claims to hate the algorithm, but they only hate it on the days it shows them who they really are.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
