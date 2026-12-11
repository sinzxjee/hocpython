import { mkdir, copyFile, cp, writeFile } from 'node:fs/promises';
const files = ['index.html', 'app.js', 'bank.js', 'practice.js', 'style.css', 'worker.js', 'runner-core.js', 'icon.svg', 'on-thi.html', 'on-thi.js', 'on-thi.css'];
await mkdir(new URL('../docs/', import.meta.url), { recursive: true });
for (const file of files) await copyFile(new URL('../public/' + file, import.meta.url), new URL('../docs/' + file, import.meta.url));
for (const file of ['MA_DE_01.md', 'MA_DE_02.md', 'MA_DE_03.md', 'MA_DE_04.md', 'MA_DE_05.md', 'MA_DE_06.md', 'MA_DE_07.md', 'MA_DE_08.md', 'KEY.md']) await copyFile(new URL('../' + file, import.meta.url), new URL('../docs/' + file, import.meta.url));
await cp(new URL('../public/vendor/monaco/', import.meta.url), new URL('../docs/vendor/monaco/', import.meta.url), { recursive: true });
await writeFile(new URL('../docs/.nojekyll', import.meta.url), '');
console.log('GitHub Pages files built in docs/');
