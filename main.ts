import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const letter = data[i] | 32;
  if (letter >= 97 && letter <= 122) data[i] ^= 32;
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
