// Post-build fix for the static export's segment-prefetch files.
//
// The Next.js client requests prefetch data as ONE flat file per segment, converting every "/"
// of the segment path into "." (see convertSegmentPathToStaticExportFilename in
// next/dist/shared/lib/segment-cache/segment-value-encoding.js), e.g.
//   /en/__next.$d$lang.__PAGE__.txt
// but `next build` (16.5, observed on Windows) writes nested folders instead:
//   out/en/__next.$d$lang/__PAGE__.txt
// The mismatch makes every prefetch 404 (console errors, slower navigations).
// This script moves the nested files to the flat names the client expects.
// It is a no-op when the export is already flat.
import { readdir, rename, rm, stat } from 'node:fs/promises';
import path from 'node:path';

const outDir = path.resolve(import.meta.dirname, '..', 'out');

async function filesIn(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...(await filesIn(path.join(dir, entry.name), rel)));
    else files.push(rel);
  }
  return files;
}

let moved = 0;

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory() || entry.name === '_next') continue;
    if (entry.name.startsWith('__next.')) {
      for (const rel of await filesIn(full)) {
        const flat = path.join(dir, `${entry.name}.${rel.replace(/\//g, '.')}`);
        await rename(path.join(full, rel), flat);
        moved += 1;
      }
      await rm(full, { recursive: true, force: true });
    } else {
      await walk(full);
    }
  }
}

if (!(await stat(outDir).catch(() => null))) {
  console.error('out/ not found: run `next build` first.');
  process.exit(1);
}
await walk(outDir);
console.log(`Segment prefetch files flattened: ${moved}`);
