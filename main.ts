import { copyFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Copy the original PNG bytes unchanged; repeated runs are byte-identical.
// import.meta.dirname also handles directory names containing URL characters.
const source = join(import.meta.dirname, 'entry.png');
const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(outputDirectory, { recursive: true });
copyFileSync(source, join(outputDirectory, 'entry.png'));
console.log('Wrote entry.png');
