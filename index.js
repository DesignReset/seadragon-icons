const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const attr = (svg, name, value) => svg.replace(/^<svg[^>]*>/, (tag) =>
  (tag.includes(` ${name}="`) ? tag.replace(new RegExp(` ${name}="[^"]*"`), () => ` ${name}="${escape(value)}"`) : tag.replace('>', () => ` ${name}="${escape(value)}">`)));

/** Returns the icon's SVG text with another size, stroke, class or title. */
export function icon(svg, { size, stroke, class: extra, title } = {}) {
  let out = svg;
  if (size) out = attr(attr(out, 'width', size), 'height', size);
  if (extra) out = attr(out, 'class', `${svg.match(/^<svg[^>]* class="([^"]*)"/)?.[1] ?? ''} ${extra}`.trim());
  // Line icons are drawn at 1.5. A badge icon is drawn thicker and scaled
  // down, so every width changes by the same ratio. Bold icons are mostly
  // filled shapes and are left alone.
  if (Number(stroke) > 0 && svg.includes('seadragon-line')) {
    out = out.replace(/stroke-width="([^"]+)"/g, (_, width) => `stroke-width="${+(width * stroke / 1.5).toFixed(2)}"`);
  }
  if (title) {
    out = attr(out.replace(' aria-hidden="true"', ''), 'role', 'img').replace(/^<svg[^>]*>/, (tag) => `${tag}<title>${escape(title)}</title>`);
  }
  return out;
}

/** Fills every [data-seadragon-icon] element with its icon. Returns the elements it filled. */
export function Icons({ icons = {}, root = document, ...options } = {}) {
  return [...root.querySelectorAll('[data-seadragon-icon]')].filter((el) => {
    const { seadragonIcon: name, size, stroke, title } = el.dataset;
    const key = name.replace(/-(.)/g, (_, letter) => letter.toUpperCase());
    if (!Object.hasOwn(icons, key)) {
      console.warn(`seadragon-icons: no icon named "${name}"`);
      return false;
    }
    el.innerHTML = icon(icons[key], { ...options, ...(size && { size }), ...(stroke && { stroke }), ...(title && { title }) });
    return true;
  });
}
