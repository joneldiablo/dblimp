import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const pkgRoot = resolve(process.cwd());
const srcRoot = join(pkgRoot, "src");
const outRoots = ["dist/esm", "dist/cjs"].map((dir) => join(pkgRoot, dir));

const walk = (dir, files = []) => {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (/\.(scss|css)$/.test(entry)) files.push(full);
  }
  return files;
};

for (const outRoot of outRoots) {
  if (!existsSync(outRoot)) continue;
  for (const file of walk(srcRoot)) {
    const target = join(outRoot, relative(srcRoot, file));
    mkdirSync(dirname(target), { recursive: true });
    cpSync(file, target);
  }
}
