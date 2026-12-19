// Builds dist/, the JavaScript that npm users install, from icons/ and
// index.js. Run `npm run build`, which runs build.mjs first.
import fs from 'node:fs';

const at = (p) => new URL(p, import.meta.url);
const write = (name, text) => fs.writeFileSync(at(`./dist/${name}`), text);
const camel = (name) => name.replace(/-(.)/g, (_, letter) => letter.toUpperCase());

fs.rmSync(at('./dist/'), { recursive: true, force: true });
fs.mkdirSync(at('./dist/'));

const source = fs.readFileSync(at('./index.js'), 'utf8');
const types = fs.readFileSync(at('./index.d.ts'), 'utf8');
const plain = source.replace(/^export /gm, '');
write('index.js', source);
write('index.cjs', `'use strict';\n${plain}\nmodule.exports = { icon, Icons };\n`);
write('index.d.ts', types);
write('index.d.cts', types);

for (const style of fs.readdirSync(at('./icons/'))) {
  const short = style.split('-')[0];
  const icons = fs.readdirSync(at(`./icons/${style}/`)).map((file) => {
    const key = camel(file.slice(0, -4));
    if (!/^[a-z][a-zA-Z0-9]*$/.test(key)) throw new Error(`${file} does not make a valid import name`);
    new Function(`const ${key} = 0`); // throws when the name is a reserved word
    const svg = fs.readFileSync(at(`./icons/${style}/${file}`), 'utf8').trim().replace(/\s*\n\s*/g, '')
      .replace('<svg ', `<svg class="seadragon-icon seadragon-${short}" width="24" height="24" aria-hidden="true" `);
    if (svg.includes("'")) throw new Error(`${style}/${file} contains a single quote`);
    return [key, svg];
  });
  if (new Set(icons.map(([key]) => key)).size !== icons.length) throw new Error(`Two ${style} icons share an import name`);

  write(`${style}.js`, icons.map(([key, svg]) => `export const ${key} = '${svg}';\n`).join(''));
  write(`${style}.cjs`, `'use strict';\n${icons.map(([key, svg]) => `exports.${key} = '${svg}';\n`).join('')}`);
  const declared = icons.map(([key]) => `export declare const ${key}: string;\n`).join('');
  write(`${style}.d.ts`, declared);
  write(`${style}.d.cts`, declared);
  // The script-tag version has the icons built in, so Icons() needs no list.
  // With both styles on a page each keeps its own: SeadragonIcons.bold.Icons().
  write(`${style}.global.js`, `(function () {\n${plain}
const icons = {\n${icons.map(([key, svg]) => `${key}:'${svg}'`).join(',\n')}\n};
const api = { icons, icon, Icons: (options) => Icons({ icons, ...options }) };
window.SeadragonIcons = Object.assign(window.SeadragonIcons || { ...api }, { ${short}: api });
})();\n`);
  console.log(`${style}: ${icons.length} icons`);
}
