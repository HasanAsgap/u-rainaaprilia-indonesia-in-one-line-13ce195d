// Indonesia in One Line — u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes a single promotional line (1-280 UTF-8 characters) to /output/entry.txt.
// Deterministic: the same bytes are written on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Climb Mount Ijen before dawn and watch blue flames flicker over a turquoise crater lake — Indonesia's most unreal sunrise, and the flight costs less than the memory is worth.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
