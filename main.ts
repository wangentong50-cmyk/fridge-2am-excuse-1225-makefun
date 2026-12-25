import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry — the snacks saw your 2 AM face yesterday and requested a transfer.";

const words = entry.trim().split(/\s+/).filter(Boolean);
if (entry.length < 1 || entry.length > 100) {
  throw new Error(`entry must be 1-100 characters, got ${entry.length}`);
}
if (words.length > 15) {
  throw new Error(`entry must be at most 15 words, got ${words.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!entry.includes("2 AM") || !entry.toLowerCase().includes("snacks")) {
  throw new Error("entry must mention 2 AM and the snacks");
}
if (entry !== entry.trim() || /\s{2,}/.test(entry)) {
  throw new Error("entry must have no leading, trailing, or double spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
