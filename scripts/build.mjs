import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

mkdirSync('dist', { recursive: true });
copyFileSync('index.html', 'dist/index.html');
const hash = createHash('sha256').update(readFileSync('index.html')).digest('hex');
console.log(`dist/index.html generated from index.html (SHA-256 ${hash})`);
