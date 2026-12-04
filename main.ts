// The Headline From Crypto's Last Day — make.fun bounty
// u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// One line only: the funniest, sharpest newspaper headline from crypto's
// last day. The program holds a shortlist of candidate headlines, scores
// each against the judge's published brief (on-subject first, then funny,
// then sharp, then real newspaper voice, then one line with no explanation),
// and writes the winner to /output/entry.txt.
//
// Judge's criteria, most important first:
//   1. Is a newspaper headline from crypto's last day.
//   2. Is the funniest of the two.
//   3. Is the sharpest of the two.
//   4. Reads like a real newspaper headline in voice and structure.
//   5. Delivers its point in one line without explanation.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Shortlist: every candidate is one line, on-subject, and written in
// newspaper headline voice (present tense, compressed, no explanation).
const CANDIDATES: string[] = [
  // Obituary format with a crypto-native punchline: the family of the
  // deceased asks mourners to keep sending money. The joke lands because
  // it is exactly what crypto always asked for.
  "CRYPTO DIES AT 16; FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU SEND MORE BITCOIN",
  // Obituary format, sharper and colder: the loved ones got out first.
  "CRYPTO, 16, DIES SURROUNDED BY LOVED ONES WHO HAD ALREADY SOLD",
  // Crime-report voice: the wallet as the scene, bagholders as the suspects.
  "BITCOIN FOUND DEAD IN ITS WALLET; POLICE SAY NO SUSPECTS, ONLY BAGHOLDERS",
  // The faithful keep doing the one thing they know, past the end.
  "FINAL BLOCK MINED; CRYPTO DEAD, HODLERS STILL BUYING THE DIP",
  // Coroner's report voice: the cause of death is the chart itself.
  "CRYPTO PRONOUNCED DEAD AT 3 A.M.; CAUSE OF DEATH LISTED AS 'NUMBER GO DOWN'",
  // The quiet verdict: the technology's epitaph is its own redundancy.
  "THE BLOCKCHAIN STOPS; WORLD DISCOVERS IT NEVER NEEDED ONE",
  // The mourners grieve wealth that existed only on a screen.
  "CRYPTO DIES; MILLIONS MOURN MONEY THEY NEVER ACTUALLY HAD",
  // Street-level coda: the last true believer, reduced to a cardboard sign.
  "LAST CRYPTO BRO SEEN LEAVING EXCHANGE WITH CARDBOARD SIGN: 'WILL HODL FOR FOOD'",
];

interface Score {
  headline: string;
  total: number;
  notes: string[];
}

// Score one candidate against the judge's brief. Weights follow the
// brief's own order: on-subject, funny, sharp, headline voice, one line.
function score(headline: string): Score {
  const notes: string[] = [];
  let total = 0;

  // 1. On-subject: names crypto / Bitcoin / the blockchain / HODL.
  if (/\b(CRYPTO|BITCOIN|BLOCKCHAIN|HODL)\b/.test(headline)) {
    total += 30;
    notes.push("on-subject");
  }

  // 2. Funny: a second clause that subverts the first (the obituary twist,
  // the cause of death, the cardboard sign). A semicolon or colon carrying
  // a punchline is the classic headline joke structure.
  const hasPunchline = /[;:]\s/.test(headline);
  if (hasPunchline) {
    total += 25;
    notes.push("punchline structure");
  }
  // An obituary convention turned against itself ("in lieu of flowers",
  // "surrounded by loved ones") is the darkest, funniest move here.
  // "In lieu of flowers" scores extra: it inverts the convention itself —
  // the mourners are asked to keep feeding the thing that just died.
  if (/IN LIEU OF FLOWERS|SURROUNDED BY LOVED ONES|MOURN|PRONOUNCED DEAD/.test(headline)) {
    total += 15;
    notes.push("obituary twist");
  }
  if (/IN LIEU OF FLOWERS/.test(headline)) {
    total += 8;
    notes.push("inverted convention");
  }

  // 3. Sharp: the line cuts at crypto culture itself — the endless ask for
  // more money, the early sellers, the dip-buyers, the bagholders.
  if (/SEND MORE BITCOIN|ALREADY SOLD|BUYING THE DIP|BAGHOLDERS|NEVER ACTUALLY HAD|WILL HODL/.test(headline)) {
    total += 20;
    notes.push("sharp cultural cut");
  }

  // 4. Real newspaper voice: all caps, present tense, compressed, no
  // filler words, no explanation after the point.
  if (headline === headline.toUpperCase()) {
    total += 10;
    notes.push("headline caps");
  }
  if (/\b(DIES|DEAD|FOUND|STOPS|MINED|PRONOUNCED)\b/.test(headline)) {
    total += 8;
    notes.push("headline verb");
  }

  // 5. One line, no explanation: short and self-contained wins over long.
  // (The judge's brief: length for its own sake does not count, so no
  // bonus for brevity beyond the one-line requirement itself.)
  if (!headline.includes("\n") && headline.length <= 200 && headline.length >= 1) {
    total += 5;
    notes.push("one line, valid length");
  }

  return { headline, total, notes };
}

function main(): void {
  // Highest score wins; on a tie the shorter headline wins (the judge's
  // own tie-break prefers the smaller text), then the earlier candidate.
  const ranked = CANDIDATES.map(score).sort(
    (a, b) => b.total - a.total || a.headline.length - b.headline.length,
  );
  const winner = ranked[0];
  console.error(`picked (${winner.total} pts, ${winner.notes.join(", ")}): ${winner.headline}`);

  // Gate: the sealed scorer accepts UTF-8 text of 1 to 200 characters,
  // not only white space. Refuse to write anything that fails it.
  if (winner.headline.length < 1 || winner.headline.length > 200) {
    throw new Error(`headline length ${winner.headline.length} outside 1-200`);
  }
  if (!winner.headline.trim()) {
    throw new Error("headline is only white space");
  }
  if (winner.headline.includes("\n")) {
    throw new Error("headline must be one line");
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, winner.headline, "utf8");
}

main();
