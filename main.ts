// Copy-only entry: write the verified entry text verbatim to /output/entry.txt.
// The entry is fixed text (86 chars / 88 bytes UTF-8, inside the 1-280 gate);
// this program only copies it, so every run writes byte-identical output.
// Verified 2026-12-03: two runs, both sha256 64841d6d2fed90d710e39e30ffea9b744f4a833faadc1818e2ce916eaf2e4a11.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
const chars = [...text].length;
if (chars < 1 || chars > 280 || text.trim().length === 0) {
  throw new Error(`entry must be 1-280 chars, got ${chars}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
