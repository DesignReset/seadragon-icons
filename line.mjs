// Turns a bold duotone drawing into its line duotone version. build.mjs uses it.
// Filled shapes become outlines, and the parts of a line that a shape in front
// of it would cover are cut away, so outlines never cross each other.
const WIDTH = 1.5;
const SOFT = '.5';
const NEAR = 0.35; // closer than this to another outline counts as the same line
const round = (n) => String(+n.toFixed(2)).replace(/^(-?)0\./, '$1.');
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// An SVG arc as cubic curves (the conversion in the SVG spec, appendix B.2.4).
function arc([x1, y1], rx, ry, angle, large, sweep, [x2, y2]) {
  if (!rx || !ry || (x1 === x2 && y1 === y2)) return [[[x1, y1], [x1, y1], [x2, y2], [x2, y2]]];
  const phi = (angle * Math.PI) / 180, cos = Math.cos(phi), sin = Math.sin(phi);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  const x = cos * dx + sin * dy, y = -sin * dx + cos * dy;
  rx = Math.abs(rx); ry = Math.abs(ry);
  const grow = Math.sqrt((x / rx) ** 2 + (y / ry) ** 2);
  if (grow > 1) { rx *= grow; ry *= grow; }
  const q = (rx * y) ** 2 + (ry * x) ** 2;
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, ((rx * ry) ** 2 - q) / q));
  const cx = (k * rx * y) / ry, cy = (-k * ry * x) / rx;
  const from = Math.atan2((y - cy) / ry, (x - cx) / rx);
  let turn = Math.atan2((-y - cy) / ry, (-x - cx) / rx) - from;
  if (sweep && turn < 0) turn += 2 * Math.PI;
  if (!sweep && turn > 0) turn -= 2 * Math.PI;
  const parts = Math.ceil(Math.abs(turn) / (Math.PI / 2) - 1e-6), step = turn / parts, h = (4 / 3) * Math.tan(step / 4);
  const put = (a, b) => [cos * (cx + rx * a) - sin * (cy + ry * b) + (x1 + x2) / 2, sin * (cx + rx * a) + cos * (cy + ry * b) + (y1 + y2) / 2];
  return Array.from({ length: parts }, (_, i) => {
    const a = from + i * step, b = a + step;
    return [put(Math.cos(a), Math.sin(a)), put(Math.cos(a) - h * Math.sin(a), Math.sin(a) + h * Math.cos(a)), put(Math.cos(b) + h * Math.sin(b), Math.sin(b) - h * Math.cos(b)), put(Math.cos(b), Math.sin(b))];
  });
}

// Path data as subpaths: { closed, curves: [[p0, p1, p2, p3], ...] }.
function parse(d) {
  const subs = [];
  let p = [0, 0], start = p, last = null, sub = null;
  const open = () => sub ?? subs[subs.push(sub = { closed: false, curves: [] }) - 1];
  const line = (to) => { open().curves.push([p, p, to, to]); p = to; last = null; };
  for (const [, cmd, rest] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    const C = cmd.toUpperCase(), rel = cmd !== C;
    let s = rest.trim();
    const num = () => { const m = s.match(/^[\s,]*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/i); if (!m) throw new Error(`Bad path: ${d}`); s = s.slice(m[0].length); return +m[1]; };
    const flag = () => { s = s.replace(/^[\s,]+/, ''); const f = +s[0]; s = s.slice(1); return f; };
    const xy = () => { const a = num(), b = num(); return rel ? [p[0] + a, p[1] + b] : [a, b]; };
    if (C === 'Z') { if (dist(p, start) > 0.01) line(start); open().closed = true; sub = null; p = start; last = null; continue; }
    let first = true;
    do {
      if (C === 'M' && first) { p = start = xy(); sub = null; last = null; }
      else if (C === 'M' || C === 'L') line(xy());
      else if (C === 'H') line([num() + (rel ? p[0] : 0), p[1]]);
      else if (C === 'V') line([p[0], num() + (rel ? p[1] : 0)]);
      else if (C === 'C' || C === 'S') {
        const a = C === 'C' ? xy() : last ? [2 * p[0] - last[0], 2 * p[1] - last[1]] : p, b = xy(), to = xy();
        open().curves.push([p, a, b, to]); p = to; last = b;
      } else if (C === 'A') {
        const rx = num(), ry = num(), angle = num(), large = flag(), sweep = flag(), to = xy();
        open().curves.push(...arc(p, rx, ry, angle, large, sweep, to)); p = to; last = null;
      } else throw new Error(`Path command ${cmd} is not supported: ${d}`);
      first = false;
      s = s.trim();
    } while (s);
  }
  return subs;
}

const at = ([a, b, c, d], t) => { const u = 1 - t; return [0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
function slice([a, b, c, d], t0, t1) {
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const split = ([a, b, c, d], t) => { const e = mix(a, b, t), f = mix(b, c, t), g = mix(c, d, t), h = mix(e, f, t), i = mix(f, g, t), j = mix(h, i, t); return [[a, e, h, j], [j, i, g, d]]; };
  const left = t1 < 1 ? split([a, b, c, d], t1)[0] : [a, b, c, d];
  return t0 > 0 ? split(left, t0 / t1)[1] : left;
}
const direction = (c, t) => { const a = at(c, Math.max(0, t - 0.02)), b = at(c, Math.min(1, t + 0.02)), l = dist(a, b) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
const STEPS = 24;
const polygon = (sub) => sub.curves.flatMap((c) => Array.from({ length: STEPS }, (_, i) => at(c, i / STEPS)));

function inside(shape, [x, y]) {
  let wind = 0;
  for (const pts of shape.polygons) for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
    const side = (bx - ax) * (y - ay) - (x - ax) * (by - ay);
    if (ay <= y && by > y && side > 0) wind++;
    if (ay > y && by <= y && side < 0) wind--;
  }
  return wind !== 0;
}
function edge(shape, [x, y]) {
  let best = Infinity;
  for (const pts of shape.polygons) for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length], dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(x - ax - t * dx, y - ay - t * dy));
  }
  return best;
}

// True where a line runs right beside a solid line: the two would look like one
// blurred line, so only the solid one is drawn.
function beside(line, [x, y], [ux, uy]) {
  for (const { curves } of line.subs) for (const c of curves) for (let i = 0; i < STEPS; i++) {
    const [ax, ay] = at(c, i / STEPS), [bx, by] = at(c, (i + 1) / STEPS), dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy);
    if (l < 1e-6 || Math.abs((dx * ux + dy * uy) / l) < 0.94) continue;
    const t = ((x - ax) * dx + (y - ay) * dy) / (l * l);
    if (t >= 0 && t <= 1 && Math.hypot(x - ax - t * dx, y - ay - t * dy) < 1.1) return true;
  }
  return false;
}

// What is left of a path once the hidden parts are gone, or null if all of it is.
function visible(subs, hidden) {
  let cut = false;
  const runs = [];
  for (const sub of subs) {
    const mine = [];
    let run = null;
    for (const c of sub.curves) {
      const marks = [0];
      const off = (t) => hidden(at(c, t), direction(c, t));
      let was = off(0.0001);
      const first = was;
      for (let i = 1; i <= STEPS; i++) {
        const t = Math.min(i / STEPS, 0.9999), now = off(t);
        if (now === was) continue;
        let lo = (i - 1) / STEPS, hi = t;
        for (let n = 0; n < 12; n++) { const mid = (lo + hi) / 2; if (off(mid) === was) lo = mid; else hi = mid; }
        marks.push(hi); was = now;
      }
      marks.push(1);
      for (let i = 0, gone = first; i < marks.length - 1; i++, gone = !gone) {
        if (gone) { cut = true; run = null; continue; }
        if (!run) mine.push(run = []);
        run.push(slice(c, marks[i], marks[i + 1]));
      }
    }
    // A closed shape starts somewhere on its outline: join the two ends again.
    if (sub.closed && mine.length > 1 && dist(mine[0][0][0], mine.at(-1).at(-1)[3]) < 0.02) mine[0] = [...mine.pop(), ...mine[0]];
    for (const r of mine) {
      const whole = sub.closed && r.length === sub.curves.length && dist(r[0][0], r.at(-1)[3]) < 0.02;
      const length = r.reduce((sum, c) => { for (let i = 0; i < 8; i++) sum += dist(at(c, i / 8), at(c, (i + 1) / 8)); return sum; }, 0);
      const uncut = dist(r[0][0], sub.curves[0][0]) < 1e-6 && dist(r.at(-1)[3], sub.curves.at(-1)[3]) < 1e-6 && r.length === sub.curves.length;
      // Cutting can leave a stub shorter than the line is wide: drop it.
      if (uncut || length > 1.8) runs.push({ curves: r, closed: whole });
    }
  }
  return { cut, runs };
}

function write(runs) {
  return runs.map(({ curves, closed }) => {
    const n = ([x, y]) => `${round(x)} ${round(y)}`;
    return `M${n(curves[0][0])}` + curves.map(([a, b, c, d]) => {
      const straight = dist(a, b) < 1e-6 && dist(c, d) < 1e-6;
      return straight ? `L${n(d)}` : `C${n(b)} ${n(c)} ${n(d)}`;
    }).join('') + (closed ? 'z' : '');
  }).join('');
}

const pen = `fill="none" stroke="currentColor" stroke-width="${WIDTH}" stroke-linecap="round" stroke-linejoin="round"`;

function read([, tag, text]) {
  const attr = Object.fromEntries([...text.matchAll(/([a-z-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
  const n = (k) => +(attr[k] ?? 0);
  let d = attr.d, dot = null;
  if (tag === 'circle' || tag === 'ellipse') {
    const rx = n('rx') || n('r'), ry = n('ry') || n('r'), x = n('cx'), y = n('cy');
    if (attr.fill !== 'none' && Math.max(rx, ry) <= 1.6) dot = `<circle cx="${attr.cx}" cy="${attr.cy}" r="${round(Math.max(0.9, Math.max(rx, ry) * 0.78))}"/>`;
    d = `M${x - rx} ${y}A${rx} ${ry} 0 0 1 ${x + rx} ${y}A${rx} ${ry} 0 0 1 ${x - rx} ${y}z`;
  }
  let thin = null;
  if (tag === 'rect') {
    const x = n('x'), y = n('y'), w = n('width'), h = n('height'), r = Math.min(n('rx'), w / 2, h / 2);
    // A bar this thin has no room for an outline: it becomes a single line.
    if (Math.min(w, h) < 3) thin = w >= h ? `M${round(x + h / 2)} ${round(y + h / 2)}H${round(x + w - h / 2)}` : `M${round(x + w / 2)} ${round(y + w / 2)}V${round(y + h - w / 2)}`;
    const c = (dx, dy) => (r ? `a${r} ${r} 0 0 1 ${dx} ${dy}` : '');
    d = `M${x + r} ${y}H${x + w - r}${c(r, r)}V${y + h - r}${c(-r, r)}H${x + r}${c(-r, -r)}V${y + r}${c(r, -r)}z`;
  }
  const subs = parse(thin ?? d);
  const turn = attr.transform?.match(/^rotate\(([-\d.]+) ([-\d.]+) ([-\d.]+)\)$/);
  if (attr.transform && !turn) throw new Error(`Transform not supported: ${attr.transform}`);
  if (turn) {
    const [a, cx, cy] = [(+turn[1] * Math.PI) / 180, +turn[2], +turn[3]];
    const spin = ([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)];
    for (const s of subs) s.curves = s.curves.map((c) => c.map(spin));
  }
  const filled = attr.fill !== 'none' && !dot && !thin;
  const { fill, stroke, 'stroke-width': w, 'stroke-linecap': cap, 'stroke-linejoin': join, ...shape } = attr;
  const same = thin ? `<path d="${thin}"` : `<${tag} ${Object.entries(shape).map(([k, v]) => `${k}="${v}"`).join(' ')}`;
  return { subs, filled, dot, polygons: filled ? subs.map(polygon) : [], same: `${same} ${pen}/>` };
}

export function toLine(svg) {
  const body = svg.replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');
  const group = body.match(/<g opacity="[^"]*">([\s\S]*?)<\/g>/);
  const shapes = (text) => [...text.matchAll(/<(path|circle|ellipse|rect)\s([^>]*?)\/>/g)].map(read);
  const soft = shapes(group?.[1] ?? ''), solid = shapes(body.replace(group?.[0] ?? '', ''));

  const draw = (layer, others) => layer.map((el, i) => {
    if (el.dot) return el.dot;
    const { cut, runs } = visible(el.subs, (p, way) =>
      layer.some((o, j) => o !== el && o.filled && (inside(o, p) ? edge(o, p) > NEAR || (el.filled && j < i) : el.filled && j < i && edge(o, p) < 0.1)) ||
      others.some((o) => !o.dot && ((o.filled && (inside(o, p) || edge(o, p) < NEAR)) || beside(o, p, way))));
    return !cut ? el.same : runs.length ? `<path d="${write(runs)}" ${pen}/>` : '';
  }).filter(Boolean);

  const back = draw(soft, solid), front = draw(solid, []);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">\n${
    back.length ? `  <g opacity="${SOFT}">\n${back.map((l) => `    ${l}`).join('\n')}\n  </g>\n` : ''}${front.map((l) => `  ${l}`).join('\n')}\n</svg>`;
}
