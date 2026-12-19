# seadragon-icons

2,135 duotone icons, each in two styles with the same name:

- **Bold duotone**: filled shapes, for navigation, empty states and larger sizes.
- **Line duotone**: 1.5px lines, for buttons, menus and text.

They come as plain SVG files and as JavaScript imports, with TypeScript types and no dependencies. Every icon uses `currentColor`, so it takes the colour of the text around it.

## Install

```sh
npm i seadragon-icons
```

## Use it with a bundler

Each icon is a string of SVG. Only the icons you import end up in your app.

```js
import { home, fileCheck } from 'seadragon-icons/line-duotone';
import { home as homeBold } from 'seadragon-icons/bold-duotone';

document.querySelector('#home').innerHTML = home;
```

Import names are the icon names in camelCase. See [Names](#names).

### Change an icon

```js
import { icon } from 'seadragon-icons';
import { home } from 'seadragon-icons/line-duotone';

icon(home, { size: 32, stroke: 2, class: 'text-primary', title: 'Home' });
```

| Option | Default | What it does |
|---|---|---|
| `size` | `24` | Width and height: pixels, or a length such as `'1em'` |
| `stroke` | `1.5` | Line thickness, from about 1 to 2. Line duotone only |
| `class` | | Adds classes to the `<svg>` |
| `title` | | A name for screen readers. Without it they skip the icon |

### Fill icons from HTML

```html
<i data-seadragon-icon="home"></i>
<i data-seadragon-icon="file-check" data-size="32" data-stroke="2" data-title="Approved"></i>
```

```js
import { Icons } from 'seadragon-icons';
import { home, fileCheck } from 'seadragon-icons/line-duotone';

Icons({ icons: { home, fileCheck } });
```

`Icons()` also takes `size`, `stroke` and `class` for every icon, and `root` to fill only part of the page. Run it again after you add new HTML.

### React and Vue

```jsx
<span dangerouslySetInnerHTML={{ __html: home }} />
```

```html
<span v-html="home"></span>
```

## Use it with a script tag

Each file holds one whole style: about 1.5 MB, or 50 KB compressed. For a live site, imports or SVG files load less.

```html
<i data-seadragon-icon="home"></i>

<script src="https://unpkg.com/seadragon-icons/dist/line-duotone.global.js"></script>
<script>SeadragonIcons.Icons();</script>
```

For bold, load `bold-duotone.global.js` instead. With both on one page, use `SeadragonIcons.line.Icons({ root })` and `SeadragonIcons.bold.Icons({ root })`.

## Use the SVG files

The files are in `icons/bold-duotone/` and `icons/line-duotone/`. They have no width or height, so set a size:

```html
<img src="node_modules/seadragon-icons/icons/line-duotone/home.svg" width="24" height="24" alt="">
```

An icon in an `<img>` is always black. Use an import, or paste the SVG into the page, to give it a colour.

## Names

An icon has one name, the same in both styles. In HTML and file names, write it with dashes. In JavaScript, write it in camelCase: remove each dash and make the next letter a capital.

| Icon | JavaScript import | HTML |
|---|---|---|
| home | `home` | `data-seadragon-icon="home"` |
| search | `search` | `data-seadragon-icon="search"` |
| settings | `settings` | `data-seadragon-icon="settings"` |
| trash | `trash` | `data-seadragon-icon="trash"` |
| log-in | `logIn` | `data-seadragon-icon="log-in"` |
| map-pin | `mapPin` | `data-seadragon-icon="map-pin"` |
| file-check | `fileCheck` | `data-seadragon-icon="file-check"` |
| user-lock | `userLock` | `data-seadragon-icon="user-lock"` |
| bell-off | `bellOff` | `data-seadragon-icon="bell-off"` |
| chart-bar | `chartBar` | `data-seadragon-icon="chart-bar"` |
| arrow-right | `arrowRight` | `data-seadragon-icon="arrow-right"` |
| letter-a-circle | `letterACircle` | `data-seadragon-icon="letter-a-circle"` |
| number-5-square | `number5Square` | `data-seadragon-icon="number-5-square"` |

Many icons also come in variants, named by their ending:

| Variant | Endings | Example |
|---|---|---|
| Badge | `-add` `-remove` `-check` `-close` `-alert` `-up` `-down` `-left` `-right` `-search` `-heart` `-star` `-bolt` `-lock` | `cart-add` is `cartAdd` |
| Off | `-off` | `camera-off` is `cameraOff` |
| Circle or square | `-circle` `-square` | `euro-circle` is `euroCircle` |

To find a name:

- **In your editor**, put the cursor between the braces of `import { } from 'seadragon-icons/line-duotone'` and press Ctrl + Space. The types list every name.
- **With pictures**, download this repository and open `preview.html`. It shows every icon and has a search box.

## Work on the icons

The drawings are in `drawings/` (bold) and `drawings-line/` (line), and `categories.json` lists them. Run `npm run build`, then open `preview.html` to see every icon.

## License

MIT
