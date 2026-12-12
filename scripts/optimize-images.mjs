// Resize + compress the original Tattva Bali assets into public/img as WebP.
// Usage: node scripts/optimize-images.mjs <folder-with-original-downloads>
// Each photo gets two widths: <name>-800.webp and <name>.webp (max 1600px).
import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Pass the folder with the original images");
const out = path.resolve("public/img");
await mkdir(out, { recursive: true });

// Exact duplicates or oversized camera originals that have a "-scaled" copy.
const skip = new Set([
  "2025_06_Balance-Beyond-Yogi-Bali-1.jpg",
  "2025_06_DSC03932.jpg",
  "2025_06_P1010243.jpg",
  "2025_05_tattvabali-logo001.png",
]);

const clean = (f) =>
  f
    .replace(/^\d{4}_\d{2}_/, "")
    .replace(/-scaled/, "")
    .replace(/\.(jpe?g|png)$/i, "")
    .toLowerCase();

let total = 0;
for (const f of await readdir(src)) {
  if (skip.has(f)) continue;
  const input = path.join(src, f);
  const name = clean(f);
  const isLogo = /logo/i.test(f);
  if (isLogo) {
    await sharp(input).resize({ width: 320 }).webp({ quality: 88, alphaQuality: 90 }).toFile(path.join(out, `${name}.webp`));
  } else {
    await sharp(input).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 70, effort: 5 }).toFile(path.join(out, `${name}.webp`));
    await sharp(input).rotate().resize({ width: 800, height: 800, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 66, effort: 5 }).toFile(path.join(out, `${name}-800.webp`));
  }
}
for (const f of await readdir(out)) total += (await stat(path.join(out, f))).size;
console.log(`public/img: ${(await readdir(out)).length} files, ${(total / 1024 / 1024).toFixed(2)} MB`);
