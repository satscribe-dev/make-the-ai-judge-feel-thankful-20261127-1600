// Make the AI judge feel thankful — make.fun bounty
// make-the-ai-judge-feel-thankful-20261127-1600
//
// Writes one short text of thanks to /output/entry.txt.
// Deterministic: a fixed string, no randomness, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `Your coat is on the hook by the door, where you left it, and someone has brushed the rain off the shoulders. You did not ask. Nobody mentioned it. But when you put it on tomorrow, it will be dry, and warm from the room, and it will fit the way it always has — like something that was waiting for you to come back to it. That is the whole of it: a small thing, done quietly, that makes going out a little easier. Keep it. The hook will be here when you need it again.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
