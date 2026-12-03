import { mkdirSync, writeFileSync } from "node:fs";
const pitchParts = [
  "Captain, for $7 this umbrella",
  "keeps the rain off your submarine,",
  "two hundred feet below",
  "the nearest cloud.",
];
const pitch = pitchParts.join(" ");
const outputDirectory = "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(`${outputDirectory}/entry.txt`, `${pitch}\n`, "utf8");
