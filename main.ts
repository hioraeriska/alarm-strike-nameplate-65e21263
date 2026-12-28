import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Your thumbprint is worn into my snooze button, so at 6:30 I rang Dana and she has screwed my nameplate over yours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse);
console.log(excuse);
