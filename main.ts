// Toddler's One-Line Negotiation — run251
// Rubric (each /5): toddler voice / lands in one read / freshness.
// Draft variants considered:
//  1. "I not sleepy, my eyes just closing for fun. One more story, then I boss of bed."        voice 4, lands 3, fresh 3 = 10
//  2. "Okay I eat ONE pea, but you gotta say sorry to my tummy first."                        voice 5, lands 4, fresh 4 = 13
//  3. "Five more minutes is my final offer. I learned that from you, Mama."                   voice 3, lands 4, fresh 3 = 10
//  4. "I go bed when moon says sorry for being up so late."                                   voice 4, lands 3, fresh 4 = 11
//  5. "No broccoli, Mama. That's tiny trees and I not a dinosaur today."                      voice 5, lands 5, fresh 3 = 13
//  6. "One more story, then I sleep super fast. Deal? You gotta shake my foot."              voice 5, lands 5, fresh 5 = 15
//  7. "I already brushed teeth yesterday. They still clean, probably."                        voice 4, lands 4, fresh 3 = 11
//  8. "If I sleep now, tomorrow comes too fast and I miss snack."                             voice 4, lands 3, fresh 4 = 11
//  9. "You read the book again but slower, so bedtime gets lost."                             voice 3, lands 4, fresh 5 = 12
// 10. "I not arguing, I just talking with my serious eyebrows on."                            voice 5, lands 4, fresh 4 = 13
//
// Winner is #6: a real negotiation (terms, then a handshake substitute a
// toddler would invent), the joke is visible instantly, and "shake my foot"
// is the fresh physical detail no adult negotiator would propose.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { line: string; voice: number; lands: number; fresh: number };

const candidates: Candidate[] = [
  { line: "Okay I eat ONE pea, but you gotta say sorry to my tummy first.", voice: 5, lands: 4, fresh: 4 },
  { line: "No broccoli, Mama. That's tiny trees and I not a dinosaur today.", voice: 5, lands: 5, fresh: 3 },
  { line: "One more story, then I sleep super fast. Deal? You gotta shake my foot.", voice: 5, lands: 5, fresh: 5 },
  { line: "You read the book again but slower, so bedtime gets lost.", voice: 3, lands: 4, fresh: 5 },
  { line: "I not arguing, I just talking with my serious eyebrows on.", voice: 5, lands: 4, fresh: 4 },
];

function total(c: Candidate): number {
  return c.voice + c.lands + c.fresh;
}

const eligible = candidates.filter(
  (c) => c.line.length >= 1 && c.line.length <= 120 && !c.line.includes("\n") && c.line.trim() === c.line,
);
if (eligible.length === 0) throw new Error("no eligible line");

const winner = eligible.reduce((best, c) => (total(c) > total(best) ? c : best), eligible[0]);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.line + "\n", "utf8");
console.log(winner.line);
console.log(`chars=${winner.line.length} score=${total(winner)}/15`);
