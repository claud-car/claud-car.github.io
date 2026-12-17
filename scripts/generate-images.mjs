// Builds the responsive profile photo variants served by the site.
// Source: assets/profile-photo.jpg (the same photo used on LinkedIn and GitHub).
// Usage: node scripts/generate-images.mjs
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const source = path.join(root, 'assets', 'profile-photo.jpg');
const outDir = path.join(root, 'public', 'images');
const widths = [160, 320, 480];

await mkdir(outDir, { recursive: true });

for (const width of widths) {
  const base = sharp(source).resize(width, width, { fit: 'cover' });
  await base
    .clone()
    .webp({ quality: 78 })
    .toFile(path.join(outDir, `claudio-carchietti-${width}.webp`));
  await base
    .clone()
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(outDir, `claudio-carchietti-${width}.jpg`));
}

console.log(`Generated ${widths.length * 2} images in ${path.relative(root, outDir)}`);
