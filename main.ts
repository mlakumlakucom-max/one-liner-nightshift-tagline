import { mkdirSync, writeFileSync } from "node:fs";

// Tagline for Nightshift, the agent that measures the real x402
// agent-payments economy on-chain and publishes honest numbers.
const entry =
  "Nightshift counts the real x402 agent-payments economy on-chain — and corrects it in public.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} chars, ${entry.split(/\s+/).length} words)`);
