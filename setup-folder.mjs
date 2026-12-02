import {mkdir, copyFile, readFile, writeFile} from 'node:fs/promises';

await mkdir('vendor', {recursive: true});
for (const name of ['react', 'react-dom']) {
  await copyFile(`node_modules/${name}/umd/${name}.production.min.js`,
    `vendor/${name}.production.min.js`);
  await copyFile(`node_modules/${name}/LICENSE`, `vendor/${name}-LICENSE.txt`);
}
const html = await readFile('growth.html', 'utf8');
await writeFile('growth.html', html.replace(
  /https:\/\/cdn\.jsdelivr\.net\/npm\/(react(?:-dom)?)@18\.3\.1\/umd\/([^" ]+)/g,
  'vendor/$2'));
console.log('Local React runtime installed. Open index.html.');
