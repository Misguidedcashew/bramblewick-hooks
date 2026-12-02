import { compilePack } from "@foundryvtt/foundryvtt-cli";
const R = process.argv[2] ?? ".";
for (const p of ["bramblewick-character-options", "bramblewick-items", "bramblewick-encounters", "bramblewick-tables"]) {
  await compilePack(`${R}/src/packs/${p}`, `${R}/packs/${p}`, { log: false, recursive: true });
  console.log("built", p);
}
