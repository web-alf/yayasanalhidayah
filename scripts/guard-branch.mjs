// Deploy guard: refuse to deploy from the wrong branch or a dirty tree.
//
//   bun scripts/guard-branch.mjs main   → used by `bun run deploy` (production)
//   bun scripts/guard-branch.mjs dev    → used by `bun run deploy:preview`
//
// Workflow: all work happens on `dev` → preview URL → PR dev→main on GitHub →
// production deploy from `main`. Nobody edits `main` directly.

import { execSync } from 'node:child_process';

const expected = process.argv[2];
if (!expected) {
  console.error('Pakai: bun scripts/guard-branch.mjs <branch>');
  process.exit(1);
}

const git = (cmd) => execSync(`git ${cmd}`, { encoding: 'utf8' }).trim();

const branch = git('rev-parse --abbrev-ref HEAD');
if (branch !== expected) {
  console.error(`✖ Deploy ini hanya boleh dari branch "${expected}", sekarang di "${branch}".`);
  console.error(expected === 'main'
    ? '  Produksi di-deploy dari main setelah PR dev→main di-merge. Jalankan: git switch main && git pull'
    : '  Preview di-deploy dari dev. Jalankan: git switch dev');
  process.exit(1);
}

if (git('status --porcelain')) {
  console.error('✖ Masih ada perubahan yang belum di-commit. Commit dulu supaya yang di-deploy sama dengan yang ada di git.');
  process.exit(1);
}

console.log(`✔ Branch "${branch}" bersih, lanjut deploy.`);
