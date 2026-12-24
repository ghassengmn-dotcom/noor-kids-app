import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const moduleOrder = [
  'src/data/extraCategories.js',
  'src/data/curriculum.js',
  'src/data/voices.js',
  'src/art/extraIllustrations.js',
  'src/art/illustrations.js',
  'src/audio/voiceRecorder.js',
  'src/audio/soundEngine.js',
  'src/modes/rubMode.js',
  'src/modes/traceMode.js',
  'src/modes/wordBuilderMode.js',
  'src/parent/parentCorner.js',
  'src/app.js'
];

function stripModuleSyntax(code) {
  return code
    .replace(/^import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^export\s+(?=(?:const|let|var|function|async\s+function|class)\b)/gm, '');
}

const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(rootDir, 'src/styles/main.css'), 'utf8');

const bundledJs = [
  '(function () {',
  "  'use strict';",
  ...moduleOrder.map((relPath) => {
    const raw = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
    return `\n// --- ${relPath} ---\n` + stripModuleSyntax(raw);
  }),
  '})();'
].join('\n');

let standaloneHtml = html
  .replace(/<link\s+rel="manifest"[^>]*>\s*/i, '')
  .replace(/<link\s+rel="icon"[^>]*>\s*/i, '')
  .replace(
    /<link\s+rel="stylesheet"\s+href="\.\/src\/styles\/main\.css"\s*\/?>/i,
    `<style>\n${css}\n  </style>`
  )
  .replace(
    /<script\s+type="module"\s+src="\.\/src\/app\.js"><\/script>/i,
    `<script>\n${bundledJs}\n  </script>`
  );

const distDir = path.join(rootDir, 'dist');
fs.mkdirSync(distDir, { recursive: true });
const outFile = path.join(distDir, 'index.html');
fs.writeFileSync(outFile, standaloneHtml, 'utf8');

console.log(`Built standalone app: ${outFile} (${(standaloneHtml.length / 1024).toFixed(1)} KB)`);
