// Builds icons/ and preview.html. No packages needed:
//   node build.mjs
//
// drawings/        one SVG per hand-drawn icon. Edit or add icons here, and
//                  list each one in categories.json.
// drawings-line/   the same icons drawn by hand as line duotone.
// line.mjs         stands in for a drawing that has no line version yet: it
//                  makes one from the bold drawing.
// variants.mjs     the icons made from those: badges, "off", circles, squares.
// icons/           output: a folder for each style. Emptied and rewritten every time.
// preview.html     output: every icon on one page, in both styles.
import fs from 'node:fs';
import { toLine } from './line.mjs';
import { badges, bases, symbols, shapes } from './variants.mjs';

const at = (p) => new URL(p, import.meta.url);
const categories = JSON.parse(fs.readFileSync(at('./categories.json'), 'utf8'));
const files = fs.readdirSync(at('./drawings/')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4));
const listed = Object.values(categories).flat();

const missing = listed.filter((n) => !files.includes(n));
const unlisted = files.filter((n) => !listed.includes(n));
const repeated = listed.filter((n, i) => listed.indexOf(n) !== i);
const unknown = bases.filter((n, i) => !files.includes(n) || bases.indexOf(n) !== i);
if (missing.length || unlisted.length || repeated.length || unknown.length) {
  console.error({ missing, unlisted, repeated, unknown });
  process.exit(1);
}

const redrawn = fs.readdirSync(at('./drawings-line/')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4));
const stray = redrawn.filter((n) => !files.includes(n));
if (stray.length) {
  console.error({ stray });
  process.exit(1);
}

const read = (folder, n) => fs.readFileSync(at(`./${folder}/${n}.svg`), 'utf8').trim();
const styles = {
  'bold-duotone': { width: 2, small: 2.5, soft: '.4', faded: '.55', drawing: (n) => read('drawings', n) },
  'line-duotone': { width: 1.5, small: 2, soft: '.5', faded: '.6', drawing: (n) => (redrawn.includes(n) ? read('drawings-line', n) : toLine(read('drawings', n))) },
};

const plain = (svg) => svg.replace(/\s+/g, '');
const wrap = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">\n${inner}\n</svg>`;
const bold = styles['bold-duotone'].icons = new Map(files.map((n) => [n, styles['bold-duotone'].drawing(n)]));
const lines = styles['line-duotone'].icons = new Map(files.map((n) => [n, styles['line-duotone'].drawing(n)]));
const seen = new Set([...bold.values()].map(plain));
// make(style) returns the icon in that style. Both styles get the same names.
const add = (list, name, make) => {
  // The drawing wins, and nothing is added twice: arrow-up is already a
  // circle, so there is no arrow-up-circle.
  const first = make(styles['bold-duotone']);
  if (bold.has(name) || seen.has(plain(first))) return;
  seen.add(plain(first));
  bold.set(name, first);
  lines.set(name, make(styles['line-duotone']));
  list.push(name);
};
const line = (d, { width }) => `  <path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const inside = (name, { icons }) => icons.get(name).replace(/^<svg[^>]*>\s*|\s*<\/svg>$/g, '').replace(/^/gm, '  ');

// The preview lists these apart from the icons, under the icon they come from.
const variants = {};
for (const base of listed.filter((n) => bases.includes(n))) {
  const list = variants[base] = [];
  for (const [badge, { line: l, fill }] of Object.entries(badges)) {
    add(list, `${base}-${badge}`, (s) => wrap([
      // Lines get thicker first, so they still look the right width once scaled.
      `  <g transform="scale(.74)">\n${inside(base, s).replaceAll(`stroke-width="${s.width}"`, `stroke-width="${s.small}"`)}\n  </g>`,
      l && line(l, s), fill && `  <path d="${fill}"/>`,
    ].filter(Boolean).join('\n')));
  }
  // Off: the whole icon fades back and one solid line crosses it.
  add(list, `${base}-off`, (s) => wrap(`  <g opacity="${s.faded}">\n${inside(base, s)}\n  </g>\n${line('M3.5 3.5l17 17', s)}`));
}
for (const [category, set] of Object.entries(symbols)) {
  const list = categories[category] = [];
  for (const [name, d] of Object.entries(set)) {
    for (const [shape, markup] of Object.entries(shapes)) {
      add(list, `${name}-${shape}`, (s) => wrap(`  <g opacity="${s.soft}">\n    ${s.width === 2 ? markup : markup.replace('/>', ' fill="none" stroke="currentColor" stroke-width="1.5"/>')}\n  </g>\n${line(d, s)}`));
    }
  }
}

fs.rmSync(at('./icons/'), { recursive: true, force: true });
for (const [style, { icons }] of Object.entries(styles)) {
  fs.mkdirSync(at(`./icons/${style}/`), { recursive: true });
  for (const [name, svg] of icons) fs.writeFileSync(at(`./icons/${style}/${name}.svg`), svg + '\n');
}

const svg = (icons, name) => icons.get(name).replace(/>\s+</g, '><');
const part = (id, title, note, groups) => `
  <div class="part" id="${id}">
  <h2>${title} <small>${Object.values(groups).flat().length}</small></h2>
  <p>${note}</p>${Object.entries(groups).map(([name, names]) => `
  <section>
    <h3>${name} <small>${names.length}</small></h3>
    <div class="grid">${names.map((n) => `
      <button type="button" data-name="${n}">${svg(bold, n)}${svg(lines, n).replace('<svg', '<svg class="l"')}<span>${n}</span></button>`).join('')}
    </div>
  </section>`).join('')}
  </div>`;
const sections = part('icons', 'Icons', 'Every icon, by category.', categories)
  + part('variants', 'Variants', 'Icons with a badge or an off line, grouped by the icon they come from.', variants);

fs.writeFileSync(new URL('./preview.html', import.meta.url), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Seadragon icons</title>
<style>
  :root { color-scheme: light dark; --bg: light-dark(#faf9f6, #15181c); --card: light-dark(#fff, #1d2126); --line: light-dark(#e5e2da, #30363d); --text: light-dark(#20262c, #e8eaed); --muted: light-dark(#646b73, #9aa3ad); --icon: light-dark(#1d6b57, #6cc9ad); --size: 32px; --thick: 1; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--text); font: 15px/1.5 system-ui, sans-serif; }
  header { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: wrap; gap: 12px 20px; align-items: center; padding: 14px 24px; background: var(--bg); border-bottom: 1px solid var(--line); }
  h1 { margin: 0 auto 0 0; font-size: 18px; }
  label { display: flex; gap: 8px; align-items: center; color: var(--muted); font-size: 13px; }
  input[type=search] { width: 200px; padding: 8px 12px; font: inherit; color: inherit; background: var(--card); border: 1px solid #858b92; border-radius: 8px; }
  select { padding: 7px 8px; font: inherit; color: var(--text); background: var(--card); border: 1px solid #858b92; border-radius: 8px; }
  /* --thick is the chosen stroke divided by 1.5. Badge icons are drawn at 2 and scaled down. */
  svg.l [stroke-width="1.5"] { stroke-width: calc(1.5 * var(--thick)); } svg.l [stroke-width="2"] { stroke-width: calc(2 * var(--thick)); }
  label:has(:disabled) { opacity: .5; }
  main:not(.line) svg.l, main.line svg:not(.l) { display: none; }
  #mode { display: flex; gap: 8px; align-items: center; padding: 7px 12px; font: inherit; color: inherit; background: var(--card); border: 1px solid #858b92; border-radius: 8px; cursor: pointer; }
  #mode:hover { border-color: var(--icon); } #mode svg { width: 20px; height: 20px; }
  #mode:not(.dark) svg + svg, #mode.dark svg:first-child { display: none; }
  input[type=color] { width: 36px; height: 28px; padding: 0; border: 0; background: none; }
  input[type=range] { accent-color: var(--icon); }
  main { padding: 8px 24px 64px; }
  /* Only the variants wait to be drawn: a guessed height above them would throw off the jump link. */
  #variants section { content-visibility: auto; contain-intrinsic-size: auto 280px; }
  .part { scroll-margin-top: var(--head, 0px); } .part + .part { margin-top: 48px; border-top: 1px solid var(--line); }
  h2 { margin: 24px 0 0; font-size: 24px; } .part > p { margin: 0; color: var(--muted); }
  h3 { margin: 24px 0 10px; font-size: 15px; } nav { display: flex; gap: 16px; } nav a { color: inherit; } small { color: var(--muted); font-weight: 400; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 8px; }
  .grid button { display: grid; justify-items: center; align-content: center; gap: 10px; min-height: 104px; padding: 12px 4px; font: inherit; color: inherit; background: var(--card); border: 1px solid var(--line); border-radius: 12px; cursor: pointer; }
  .grid button:hover { border-color: var(--icon); }
  :focus-visible { outline: 2px solid var(--icon); outline-offset: 2px; }
  .grid svg { width: var(--size); height: var(--size); color: var(--icon); }
  .grid span { font-size: 12px; color: var(--muted); overflow-wrap: anywhere; }
  [hidden] { display: none !important; }
  #status { position: fixed; inset: auto 0 20px; margin: auto; width: max-content; max-width: 90vw; padding: 8px 16px; border-radius: 99px; background: var(--text); color: var(--bg); } #status:empty { display: none; }
</style>
</head>
<body>
<header>
  <h1>Seadragon icons <small>${bold.size} in each style</small></h1>
  <nav><a href="#icons">Icons</a><a href="#variants">Variants</a></nav>
  <label>Style <select id="style"><option value="bold">Bold duotone</option><option value="line">Line duotone</option></select></label>
  <label>Size <input type="range" id="size" min="16" max="64" step="4" value="32"><output id="px">32px</output></label>
  <label>Stroke <input type="range" id="stroke" min="1" max="2" step="0.1" value="1.5"><output id="sw">1.5</output></label>
  <label>Colour <input type="color" id="colour" value="#1d6b57"></label>
  <input type="search" id="q" placeholder="Search icons" aria-label="Search icons">
  <button type="button" id="mode">${svg(lines, 'moon')}${svg(lines, 'sun')}<span></span></button>
</header>
<main>${sections}
  <p id="none" hidden>No icons match that search.</p>
</main>
<div id="status" role="status"></div>
<script>
  const $ = (id) => document.getElementById(id), root = document.documentElement.style;
  let timer;
  $('size').oninput = (e) => { root.setProperty('--size', e.target.value + 'px'); $('px').value = e.target.value + 'px'; };
  const main = document.querySelector('main'), style = $('style');
  // Bold icons are mostly filled shapes, so the stroke slider is for line only.
  (style.onchange = () => { $('stroke').disabled = !main.classList.toggle('line', style.value === 'line'); })();
  const thick = () => $('stroke').value / 1.5;
  ($('stroke').oninput = () => { root.setProperty('--thick', thick()); $('sw').value = (+$('stroke').value).toFixed(1); })();
  // Follows the computer's setting until the button is used, then remembers the choice.
  const system = matchMedia('(prefers-color-scheme: dark)');
  let mode = null;
  try { mode = localStorage.getItem('seadragon-icons-mode'); } catch {}
  const paint = () => {
    const dark = mode ? mode === 'dark' : system.matches;
    root.colorScheme = dark ? 'dark' : 'light';
    $('mode').classList.toggle('dark', dark);
    $('mode').querySelector('span').textContent = dark ? 'Light mode' : 'Dark mode';
  };
  system.onchange = paint;
  $('mode').onclick = () => {
    mode = $('mode').classList.contains('dark') ? 'light' : 'dark';
    try { localStorage.setItem('seadragon-icons-mode', mode); } catch {}
    paint();
  };
  paint();
  $('colour').oninput = (e) => root.setProperty('--icon', e.target.value);
  $('q').oninput = (e) => {
    const q = e.target.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('section').forEach((s) => {
      let hits = 0;
      s.querySelectorAll('button').forEach((b) => { b.hidden = !b.dataset.name.includes(q); if (!b.hidden) hits++; });
      s.hidden = !hits; shown += hits;
    });
    document.querySelectorAll('.part').forEach((p) => { p.hidden = !p.querySelector('section:not([hidden])'); });
    $('none').hidden = shown > 0;
  };
  // Jump links stop below the header, which wraps to more lines on narrow screens.
  new ResizeObserver(([e]) => root.setProperty('--head', e.target.offsetHeight + 'px')).observe(document.querySelector('header'));
  // The clipboard API can be blocked (an embedded page, no permission), so
  // fall back to copying from a temporary textarea.
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    const t = document.createElement('textarea');
    t.value = text; t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t); t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
  main.onclick = async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const ok = await copy(style.value === 'line'
      ? b.querySelector('svg.l').outerHTML.replace(' class="l"', '').replace(/stroke-width="([^"]+)"/g, (_, w) => 'stroke-width="' + +(w * thick()).toFixed(2) + '"')
      : b.querySelector('svg').outerHTML);
    b.focus();
    $('status').textContent = (ok ? 'Copied ' : 'Could not copy ') + b.dataset.name;
    clearTimeout(timer); timer = setTimeout(() => { $('status').textContent = ''; }, 1600);
  };
</script>
</body>
</html>
`);
console.log(`${bold.size} icons in ${Object.keys(styles).length} styles: ${files.length} drawings, ${bold.size - files.length} variants`);
