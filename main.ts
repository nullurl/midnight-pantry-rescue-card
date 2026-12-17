// Midnight Pantry Rescue: one recipe card a tired cook can make entirely
// from cupboard and freezer staples. Writes /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const card = [
  "Midnight Tuna, Pea & Chilli Spaghetti (1 serving, 12 min)",
  "No shop run: all of this lives in a cupboard or freezer.",
  "",
  "Ingredients",
  "- 200 g spaghetti; 3 tbsp olive oil",
  "- 3 sliced garlic cloves; 1/2 tsp chilli flakes",
  "- 145 g canned tuna, drained; 100 g frozen peas",
  "- 1 tsp lemon juice or vinegar; salt, black pepper",
  "- 2 tbsp breadcrumbs or grated hard cheese",
  "",
  "Method",
  "1. Boil pasta in well-salted water to 1 minute shy of packet time. Save 250 ml cooking water; drain.",
  "2. Meanwhile warm oil on low; cook garlic and chilli 2 minutes to pale gold, never brown.",
  "3. Add tuna and peas with 120 ml pasta water; simmer 2 minutes, flaking the tuna.",
  "4. Add pasta and lemon. Toss hard 1 minute, splashing in pasta water until glossy, not soupy.",
  "5. Rest 30 seconds, season, top with crumbs or cheese.",
  "",
  "Pro tip: pasta water is the sauce; its starch emulsifies the oil. Splash, toss, repeat: tight, loosen; loose, toss longer.",
].join("\n");

// Guards: brief length band, all four required parts present.
if (card.length < 600 || card.length > 950) {
  throw new Error(`card is ${card.length} characters, outside 600-950`);
}
for (const part of ["Ingredients", "Method", "Pro tip:"]) {
  if (!card.includes(part)) throw new Error(`missing section: ${part}`);
}
if (!/^\d+\./m.test(card)) throw new Error("method steps missing");
// Exact ratios must survive any future edit of the card.
for (const ratio of ["200 g spaghetti", "3 tbsp olive oil", "1/2 tsp", "145 g", "100 g", "250 ml", "120 ml"]) {
  if (!card.includes(ratio)) throw new Error(`missing exact ratio: ${ratio}`);
}
const steps = card.match(/^\d+\./gm) ?? [];
if (steps.length !== 5) throw new Error(`expected 5 method steps, found ${steps.length}`);

let outPath = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(outPath, card, "utf8");
} catch {
  mkdirSync("./output", { recursive: true });
  outPath = "./output/entry.txt";
  writeFileSync(outPath, card, "utf8");
}
console.log(card);
console.log(`\nwrote ${outPath}: ${card.length} characters`);
