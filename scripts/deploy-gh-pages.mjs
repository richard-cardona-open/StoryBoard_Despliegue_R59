// Publica el contenido exacto de dist/ en la rama gh-pages.
// Crea un commit huérfano con el árbol de dist y lo sube con --force,
// de modo que la rama publicada SIEMPRE coincide con el build (incluye dotfiles como .nojekyll).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const dist = resolve('dist');
const tmp = mkdtempSync(join(tmpdir(), 'ghpages-'));
const env = { ...process.env, GIT_INDEX_FILE: join(tmp, 'index'), GIT_WORK_TREE: dist };
const g = (args, opts = {}) => execFileSync('git', args, { encoding: 'utf8', ...opts });

try {
  g(['add', '--all', '.'], { cwd: dist, env });
  const tree = g(['write-tree'], { env }).trim();
  const commit = g(['commit-tree', tree, '-m', `Deploy ${new Date().toISOString()}`], { env }).trim();
  g(['push', '--force', 'origin', `${commit}:refs/heads/gh-pages`]);
  console.log(`Publicado ${commit.slice(0, 7)} → rama gh-pages (contenido exacto de dist/)`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
