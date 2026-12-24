// Turns the built app into static HTML files. Runs at the end of "npm run build".
import { readFile, readdir, rm, writeFile } from 'node:fs/promises';

const { PAGES, missingContact, render } = await import('../.ssr/entry-server.js');
const template = await readFile('dist/index.html', 'utf8');

// Load the two Latin fonts early, so text does not shift when they arrive.
const fonts = (await readdir('dist/assets')).filter((file) => /-latin-wght-normal-.*\.woff2$/.test(file));
if (fonts.length !== 2) throw new Error(`Expected 2 Latin font files, found ${fonts.length}.`);
const preloads = fonts.map((file) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${file}" crossorigin>`).join('\n    ');

for (const page of PAGES) {
  const { head, html } = render(page);
  const output = template.replace('<!--head-->', () => `${head}\n    ${preloads}`).replace('<!--app-->', () => html);
  await writeFile(`dist/${page.file}`, output);
  console.log(`Prerendered ${page.path} to dist/${page.file}`);
}
await rm('.ssr', { recursive: true });

if (missingContact.length > 0) {
  console.warn(`\nTODO: add ${missingContact.join(', ')} in src/config/site.ts. They are hidden on the site until then.`);
}
