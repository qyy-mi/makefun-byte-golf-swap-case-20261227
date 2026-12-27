import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const d = readFileSync("/input/" + name);
for (let i = 0; i < d.length; i++) { const c = d[i] | 32; if (c > 96 && c < 123) d[i] ^= 32; }
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), d);

