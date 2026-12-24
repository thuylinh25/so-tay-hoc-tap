// Removes build output (.next, out) before a build.
// The project lives in OneDrive, which briefly locks files while syncing, so a
// plain delete can fail with EBUSY/EPERM. Strategy: try to delete with retries;
// if still locked, rename the folder aside (.trash-*) so the build can proceed,
// and sweep old .trash-* folders on later runs. Never fails the build.
import fs from 'node:fs';

const TARGETS = ['.next', 'out'];
const rm = (p, retries) =>
  fs.rmSync(p, { recursive: true, force: true, maxRetries: retries, retryDelay: 300 });

// Sweep leftovers from earlier runs (best effort).
for (const name of fs.readdirSync('.')) {
  if (!name.startsWith('.trash-')) continue;
  try { rm(name, 2); } catch { /* still locked, try next time */ }
}

for (const dir of TARGETS) {
  if (!fs.existsSync(dir)) continue;
  try {
    rm(dir, 10);
    continue;
  } catch (e) {
    console.warn(`[clean] could not delete ${dir} (${e.code}); moving it aside`);
  }
  const aside = `.trash-${dir.replace(/^\./, '')}-${Date.now()}`;
  try {
    fs.renameSync(dir, aside);
    try { rm(aside, 2); } catch { /* swept on a later run */ }
  } catch (e) {
    console.warn(`[clean] could not move ${dir} aside (${e.code}); building over it`);
  }
}
