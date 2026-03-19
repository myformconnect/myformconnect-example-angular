import fs from 'node:fs/promises';
import path from 'node:path';
import url from 'node:url';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const appDir = path.resolve(__dirname, '..');
const distDir = path.resolve(appDir, 'dist', 'app', 'browser');
const repoRoot = path.resolve(appDir, '..');

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function rmIfExists(p) {
  if (await exists(p)) {
    await fs.rm(p, { recursive: true, force: true });
  }
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const source = path.join(src, entry.name);
    const target = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(source, target);
    } else {
      await fs.copyFile(source, target);
    }
  }
}

async function main() {
  if (!(await exists(distDir))) {
    throw new Error('dist/app/browser not found. Run `npm run build` first.');
  }

  // Keep docs and helper files intact while refreshing built site output.
  await rmIfExists(path.join(repoRoot, 'assets'));
  await rmIfExists(path.join(repoRoot, 'media'));
  await rmIfExists(path.join(repoRoot, 'index.html'));
  await rmIfExists(path.join(repoRoot, '3rdpartylicenses.txt'));

  await copyDir(distDir, repoRoot);
  console.log('Published app/dist/app/browser -> repo root');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});