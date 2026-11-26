import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "I told HR my desk gets no sunlight, so they gave my plant a wellness day and kept me in the dark.";

if (text.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if ([...text].length < 1 || [...text].length > 200) {
  throw new Error("entry must be 1 to 200 characters");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
