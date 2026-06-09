// One-off image optimizer. Converts source JP/PNG art to WebP and removes the
// heavy originals. Re-run any time you drop new photos into src/assets/gallery.
//   node scripts/optimize-images.mjs
import { readdir, stat, unlink, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const gallery = path.join(root, "src/assets/gallery");
const images = path.join(root, "public/images");

let before = 0;
let after = 0;

async function toWebp(file, { width, quality }) {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) return;
  const out = file.slice(0, -ext.length) + ".webp";
  const orig = (await stat(file)).size;
  before += orig;
  let img = sharp(file).rotate();
  if (width) img = img.resize({ width, withoutEnlargement: true });
  await img.webp({ quality }).toFile(out);
  after += (await stat(out)).size;
  await unlink(file); // drop the heavy original
  console.log(`  ${path.basename(file)} -> ${path.basename(out)}`);
}

// 1) Gallery photos (thumbnails + lightbox). 1400px is plenty.
console.log("Gallery photos:");
for (const f of await readdir(gallery)) {
  await toWebp(path.join(gallery, f), { width: 1400, quality: 78 });
}

// 2) Hero (full-bleed background) — keep larger.
console.log("Feature images:");
if (existsSync(path.join(images, "hero.png")))
  await toWebp(path.join(images, "hero.png"), { width: 1920, quality: 80 });
// 3) WhyChooseUs feature image.
if (existsSync(path.join(images, "gallery-4.png")))
  await toWebp(path.join(images, "gallery-4.png"), { width: 1200, quality: 80 });

// 4) Remove unused leftovers to slim the deploy.
console.log("Removing unused assets:");
for (const f of ["gallery-1.png", "gallery-2.png", "gallery-3.png"]) {
  const p = path.join(images, f);
  if (existsSync(p)) { await unlink(p); console.log(`  removed ${f}`); }
}
const subGallery = path.join(images, "gallery");
if (existsSync(subGallery)) { await rm(subGallery, { recursive: true, force: true }); console.log("  removed images/gallery/"); }

console.log(
  `\nDone. ${(before / 1024 / 1024).toFixed(1)} MB -> ${(after / 1024 / 1024).toFixed(1)} MB (converted set)`
);
