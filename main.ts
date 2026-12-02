// Where the GPS Finally Gives Up — a Mini entry.
//
// One line, spoken by the navigation device itself at the exact moment
// it stops trying. No description, no narration: just the device,
// fed up, signing off mid-journey.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The device's final words. It has recalculated one too many times.
const LINE =
  "Recalculating... recalculating... fine. I've sent you around this roundabout three times and you ignored every turn. From here on, you're the navigation. I'm going on mute.";

// The gate: one line of text, 1 to 200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  console.error(
    `entry line must be 1-200 characters, got ${LINE.length}: ${JSON.stringify(LINE)}`,
  );
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));

// The grader sets MAKEFUN_OUTPUT_DIR; locally we fall back to output/
// next to this file so `node main.ts` just works anywhere.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${join(outputDir, "entry.txt")}`);
