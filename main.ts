import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) if ((data[i] | 32) > 96 && (data[i] | 32) < 123) data[i] ^= 32;
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
