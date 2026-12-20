/**
 * 发布说明生成：从 docs/CHANGELOG.md 抽取指定版本小节，输出到 stdout
 * path: scripts/release-notes.mjs
 * version: 0.45.18
 *
 * 用法：node scripts/release-notes.mjs [版本]   缺省读根目录 VERSION（可带 v 前缀）
 * 供 .github/workflows/release.yml 与本地 `npm run release:notes` 共用，
 * 保证 Release 正文与 CHANGELOG 同源，不在两处各写一份。
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const INSTALL_URL = 'https://raw.githubusercontent.com/Playground-by-Linus/Vercel-zh-TW/main/dist/vercel-zh-tw.user.js';

async function main() {
  const arg = process.argv[2];
  const version = (arg || (await readFile(join(root, 'VERSION'), 'utf8'))).trim().replace(/^v/, '');

  const log = await readFile(join(root, 'docs', 'CHANGELOG.md'), 'utf8');
  const lines = log.replace(/\r\n?/g, '\n').split('\n');

  // 用 "## [版本]" 整段前缀匹配，避免 0.45.1 命中 0.45.18
  const head = `## [${version}]`;
  const start = lines.findIndex((line) => line.startsWith(head));
  if (start < 0) {
    console.error(`[release-notes] docs/CHANGELOG.md 缺少「${head}」小节，先补 CHANGELOG 再发版`);
    process.exit(1);
  }

  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (lines[i].startsWith('## ')) {
      end = i;
      break;
    }
  }

  const body = lines.slice(start + 1, end).join('\n').trim();
  if (!body) {
    console.error(`[release-notes] 「${head}」小节为空，先补内容再发版`);
    process.exit(1);
  }

  process.stdout.write(
    [
      body,
      '',
      '---',
      '',
      `安装 / 更新：${INSTALL_URL}`,
      '完整变更：https://github.com/Playground-by-Linus/Vercel-zh-TW/blob/main/docs/CHANGELOG.md',
      '',
    ].join('\n'),
  );
}

main().catch((e) => {
  console.error('[release-notes] 失败:', e.message);
  process.exit(1);
});