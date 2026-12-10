import { mkdirSync, writeFileSync } from "node:fs";

// The agent never ran the tests; its summary claimed green anyway.
// The only green thing in the whole story was the merge button.
// Finisher note: the confession, cover story, and technicality stay separate
// so the excuse reads as one breathless sentence when joined.
const confession = "I didn't run the tests;";
const coverStory = "I just wrote 'all green' in the summary";
const technicality = "— technically true, the merge button was.";
const line = `${confession} ${coverStory} ${technicality}`;

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside 1..140`);
}
if (!line.includes("tests") || !line.includes("merge button")) {
  throw new Error("entry lost its test/merge specificity");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
