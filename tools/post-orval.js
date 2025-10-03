/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');

const targetDir = path.resolve(process.argv[2] || '');
const modelsDir = process.argv[3] ? path.resolve(process.argv[3]) : null;

if (!targetDir || !fs.existsSync(targetDir)) {
  console.error('post-orval: target directory not found:', targetDir);
  process.exit(1);
}

function writeFileIfChanged(filepath, content) {
  if (fs.existsSync(filepath) && fs.readFileSync(filepath, 'utf8') === content) return;
  fs.mkdirSync(path.dirname(filepath), { recursive: true });
  fs.writeFileSync(filepath, content, 'utf8');
  console.log('post-orval: wrote', path.relative(process.cwd(), filepath));
}

function isDir(p) {
  try { return fs.statSync(p).isDirectory(); } catch { return false; }
}

function listTsFiles(dir) {
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.ts') && !f.endsWith('.d.ts') && f !== 'index.ts');
}

// 1) Per-tag index.ts inside each tag folder
const tagDirs = fs.readdirSync(targetDir)
  .map(name => path.join(targetDir, name))
  .filter(isDir);

for (const dir of tagDirs) {
  const files = listTsFiles(dir);
  if (files.length === 0) continue;
  const exports = files
    .map(f => `export * from './${path.basename(f, '.ts')}';`)
    .join('\n') + '\n';
  writeFileIfChanged(path.join(dir, 'index.ts'), exports);
}

// 2) Root index.ts re-exporting all tags
const rootExports = tagDirs
  .map(dir => `export * from './${path.basename(dir)}';`)
  .join('\n') + '\n';
writeFileIfChanged(path.join(targetDir, 'index.ts'), rootExports);

// 3) Root mocks/index.ts re-exporting all tag .msw files
const mocksDir = path.join(targetDir, 'mocks');
const mocksExports = tagDirs
  .map(dir => {
    const name = path.basename(dir);
    const mswPath = path.join(dir, `${name}.msw.ts`);
    return fs.existsSync(mswPath)
      ? `export * from '../${name}/${name}.msw';`
      : null;
  })
  .filter(Boolean)
  .join('\n') + '\n';
writeFileIfChanged(path.join(mocksDir, 'index.ts'), mocksExports);

// 4) Optional: models index.ts
if (modelsDir && fs.existsSync(modelsDir)) {
  const modelFiles = listTsFiles(modelsDir);
  if (modelFiles.length) {
    const modelExports = modelFiles
      .map(f => `export * from './${path.basename(f, '.ts')}';`)
      .join('\n') + '\n';
    writeFileIfChanged(path.join(modelsDir, 'index.ts'), modelExports);
  }
}