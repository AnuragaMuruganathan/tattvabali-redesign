// Writes src/data/images.json: { name: [width, height] } for every large WebP in public/img.
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
const dir = "public/img";
const out = {};
for (const f of (await readdir(dir)).sort()) {
  if (f.endsWith("-800.webp")) continue;
  const m = await sharp(`${dir}/${f}`).metadata();
  out[f.replace(".webp", "")] = [m.width, m.height];
}
await writeFile("src/data/images.json", JSON.stringify(out, null, 0));
console.log(Object.keys(out).length, "images");
