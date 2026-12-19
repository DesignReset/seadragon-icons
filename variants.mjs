// The icons that are built from others, instead of being drawn one by one.
// build.mjs uses this file. A drawing with the same name always wins.

// 1. Badges: the drawing made smaller, with a small sign at the bottom right.
//    file + check = file-check. Each sign stays inside 16..23 on both axes,
//    which the smaller drawing leaves empty.
export const badges = {
  add: { line: 'M19.5 17.1v4.8M17.1 19.5h4.8' },
  remove: { line: 'M17.1 19.5h4.8' },
  check: { line: 'm17 19.7 1.7 1.7 3.2-3.6' },
  close: { line: 'm17.7 17.7 3.6 3.6M21.3 17.7l-3.6 3.6' },
  alert: { line: 'M19.5 16.4v2.5M19.5 22v0' },
  up: { line: 'M19.5 22v-5M17.2 19.2l2.3-2.3 2.3 2.3' },
  down: { line: 'M19.5 17v5M17.2 19.8l2.3 2.3 2.3-2.3' },
  left: { line: 'M22 19.5h-5M19.2 17.2l-2.3 2.3 2.3 2.3' },
  right: { line: 'M17 19.5h5M19.8 17.2l2.3 2.3-2.3 2.3' },
  search: { line: 'M21 21l1.2 1.2M21.2 18.9a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0z' },
  heart: { fill: 'M19.5 22.8c-2.3-1.5-3.4-2.7-3.4-4.2a1.8 1.8 0 0 1 3.4-.8 1.8 1.8 0 0 1 3.4.8c0 1.5-1.1 2.7-3.4 4.2z' },
  star: { fill: 'm19.5 15.8 1.1 2.3 2.5.4-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.4z' },
  bolt: { fill: 'M20.3 15.8 16.5 20h2.5l-.6 3.2 4.1-4.5H20z' },
  lock: { line: 'M18.2 19v-1.2a1.3 1.3 0 0 1 2.6 0V19', fill: 'M17.3 18.7h4.4a.9.9 0 0 1 .9.9v2.4a1 1 0 0 1-1 1h-4.2a1 1 0 0 1-1-1v-2.4a.9.9 0 0 1 .9-.9z' },
};

// The drawings that get every badge and an "off" version.
export const bases = `
  user users user-circle id-card mail message message-square chat phone bell inbox megaphone
  file file-text file-code files folder folder-open clipboard notebook note book book-open bookmark archive image
  database server hard-drive cloud code terminal browser globe link
  calendar clock alarm camera video film microphone headphones music playlist gallery
  cart bag basket credit-card wallet coin banknote receipt tag gift box truck store ticket
  shield lock key eye search settings home building map map-pin flag car airplane
  laptop monitor smartphone tablet printer-3d game-controller wifi battery plug cpu
  heart star light-bulb briefcase trophy graduation-cap coffee
  layers dashboard table kanban chart-bar chart-line chart-pie presentation
`.trim().split(/\s+/);

// 2. Symbols: a line sign on a circle and on a square, e.g. letter-a-circle.
const letters = {
  a: 'M8.5 16.5 12 7.5l3.5 9M9.8 13.5h4.4', b: 'M9 7.5h3.3a2.2 2.2 0 0 1 0 4.5H9zM9 12h3.8a2.2 2.2 0 0 1 0 4.5H9z',
  c: 'M15.5 9.3A4 4 0 0 0 12.5 7.5C10 7.5 8.5 9.5 8.5 12s1.5 4.5 4 4.5a4 4 0 0 0 3-1.8', d: 'M9 7.5h2a4.5 4.5 0 0 1 0 9H9z',
  e: 'M15 7.5H9v9h6M9 12h5', f: 'M15 7.5H9v9M9 12h5', g: 'M15.5 9.3a4 4 0 0 0-3-1.8C10 7.5 8.5 9.5 8.5 12s1.5 4.5 4 4.5 3-1.5 3-4h-3',
  h: 'M8.5 7.5v9M15.5 7.5v9M8.5 12h7', i: 'M12 7.5v9', j: 'M14 7.5v6a2.75 2.75 0 0 1-5.5.3', k: 'M9 7.5v9M15 7.5 9 12.8M11 11.2l4 5.3',
  l: 'M9.5 7.5v9h5.5', m: 'M8 16.5v-9l4 5 4-5v9', n: 'M8.5 16.5v-9l7 9v-9', o: 'M15.7 12c0 2.5-1.5 4.5-3.7 4.5S8.3 14.5 8.3 12 9.8 7.5 12 7.5s3.7 2 3.7 4.5z',
  p: 'M9 16.5v-9h3.5a2.75 2.75 0 0 1 0 5.5H9', q: 'M15.7 12c0 2.5-1.5 4.5-3.7 4.5S8.3 14.5 8.3 12 9.8 7.5 12 7.5s3.7 2 3.7 4.5zM13.5 14.5l2.5 2.5',
  r: 'M9 16.5v-9h3.5a2.6 2.6 0 0 1 0 5.2H9M12.5 12.7l2.7 3.8', s: 'M15 9c-.4-1-1.5-1.5-3-1.5-1.7 0-3 .7-3 2.1 0 3.2 6 1.5 6 4.8 0 1.4-1.3 2.1-3 2.1-1.5 0-2.7-.5-3.2-1.6',
  t: 'M8.5 7.5h7M12 7.5v9', u: 'M8.5 7.5V13a3.5 3.5 0 0 0 7 0V7.5', v: 'M8.5 7.5l3.5 9 3.5-9', w: 'M7.5 7.5l2 9 2.5-6.5 2.5 6.5 2-9', x: 'M8.8 7.5l6.4 9M15.2 7.5l-6.4 9',
  y: 'M8.5 7.5 12 12.3l3.5-4.8M12 12.3v4.2', z: 'M8.8 7.5h6.4l-6.4 9h6.4',
};
const numbers = {
  0: 'M15 12c0 2.8-1.2 4.5-3 4.5S9 14.8 9 12s1.2-4.5 3-4.5 3 1.7 3 4.5z', 1: 'M10 9.2l2.5-1.7v9', 2: 'M9.3 9.5c.2-1.2 1.2-2 2.7-2s2.7.8 2.7 2.2c0 2.3-3.4 3.8-5.4 6.8H15',
  3: 'M9.3 8.8c.5-.8 1.4-1.3 2.7-1.3 1.5 0 2.6.8 2.6 2.2S13.5 11.8 12 11.8c1.7 0 2.9.8 2.9 2.3s-1.2 2.4-2.9 2.4c-1.4 0-2.4-.5-2.9-1.4', 4: 'M13.5 16.5v-9L8.8 14h6.7',
  5: 'M14.5 7.5H10l-.5 4.2c.7-.5 1.5-.8 2.5-.8 1.7 0 2.9 1.1 2.9 2.8S13.7 16.5 12 16.5c-1.3 0-2.3-.5-2.8-1.4', 6: 'M14.3 8.5c-.5-.7-1.2-1-2-1C10 7.5 9 9.7 9 12.5c0 2.5 1.2 4 3 4s3-1.2 3-2.8-1.2-2.7-2.9-2.7c-1.6 0-2.8.9-3 2.3',
  7: 'M9 7.5h6l-3.8 9', 8: 'M12 11.8c-1.6 0-2.6-.8-2.6-2.1S10.4 7.5 12 7.5s2.6.9 2.6 2.2-1 2.1-2.6 2.1zM12 11.8c-1.7 0-3 .9-3 2.3s1.3 2.4 3 2.4 3-1 3-2.4-1.3-2.3-3-2.3z', 9: 'M9.7 15.5c.5.7 1.2 1 2 1 2.3 0 3.3-2.2 3.3-5 0-2.5-1.2-4-3-4s-3 1.2-3 2.8S10.2 13 11.9 13c1.6 0 2.8-.9 3-2.3',
};
const signs = {
  'arrow-up': 'M12 16.5v-9M8 11.5l4-4 4 4', 'arrow-right': 'M7.5 12h9M12.5 8l4 4-4 4', 'arrow-down': 'M12 7.5v9M8 12.5l4 4 4-4', 'arrow-left': 'M16.5 12h-9M11.5 8l-4 4 4 4',
  'arrow-up-right': 'M8.5 15.5l7-7M9.5 8.5h6v6', 'arrow-down-right': 'M8.5 8.5l7 7M15.5 9.5v6h-6', 'arrow-down-left': 'M15.5 8.5l-7 7M14.5 15.5h-6v-6', 'arrow-up-left': 'M15.5 15.5l-7-7M8.5 14.5v-6h6',
  'chevron-up': 'M8 14l4-4 4 4', 'chevron-right': 'M10 8l4 4-4 4', 'chevron-down': 'M8 10l4 4 4-4', 'chevron-left': 'M14 8l-4 4 4 4',
  'chevrons-up': 'M8.5 11.5 12 8l3.5 3.5M8.5 16l3.5-3.5 3.5 3.5', 'chevrons-right': 'M8 8.5l3.5 3.5L8 15.5M12.5 8.5 16 12l-3.5 3.5', 'chevrons-down': 'M8.5 8l3.5 3.5L15.5 8M8.5 12.5 12 16l3.5-3.5', 'chevrons-left': 'M16 8.5 12.5 12l3.5 3.5M11.5 8.5 8 12l3.5 3.5',
  'arrows-vertical': 'M12 7v10M9.5 9 12 6.8 14.5 9M9.5 15l2.5 2.2 2.5-2.2', 'arrows-horizontal': 'M7 12h10M9 9.5 6.8 12 9 14.5M15 9.5l2.2 2.5-2.2 2.5',
  'turn-left': 'M10 7.5l-3 3 3 3M7.5 10.5h5.5a3 3 0 0 1 0 6h-2', 'turn-right': 'M14 7.5l3 3-3 3M16.5 10.5H11a3 3 0 0 0 0 6h2', 'arrow-to-top': 'M8 7h8M12 17v-6.5M9 13l3-3 3 3', 'arrow-to-bottom': 'M8 17h8M12 7v6.5M9 11l3 3 3-3',
  add: 'M12 8v8M8 12h8', remove: 'M8 12h8', close: 'M9 9l6 6M15 9l-6 6', check: 'M8 12.3l2.8 2.8L16 9.5', 'check-double': 'M6.5 12.5l2.5 2.5 5-5.5M12.5 14.8l.3.3L17.8 9.5', divide: 'M8 12h8M12 8v0M12 16v0', equals: 'M8.5 10h7M8.5 14h7', 'not-equal': 'M8.5 10h7M8.5 14h7M14 7.5l-4 9',
  'greater-than': 'M9 8l6 4-6 4', 'less-than': 'M15 8l-6 4 6 4', 'plus-minus': 'M12 7v6M9 10h6M9 16.5h6', hash: 'M10.5 7.5l-1 9M14.5 7.5l-1 9M8 10.5h8.5M7.5 13.5H16', asterisk: 'M12 7.5v9M8.1 9.8l7.8 4.5M15.9 9.8l-7.8 4.5', infinity: 'M12 12c-1.2-1.7-2-2.5-3.2-2.5a2.5 2.5 0 0 0 0 5c1.2 0 2-.8 3.2-2.5s2-2.5 3.2-2.5a2.5 2.5 0 0 1 0 5c-1.2 0-2-.8-3.2-2.5z', pi: 'M8 8.5h8M10 8.5v8M14 8.5V15a1.5 1.5 0 0 0 2 1.4', root: 'M7 12.5h1.5l2 4 2-9H17',
  euro: 'M15.5 9a4 4 0 0 0-2.7-1.2c-2.3 0-3.6 1.8-3.6 4.2s1.3 4.2 3.6 4.2A4 4 0 0 0 15.5 15M7.5 11h5M7.5 13.3h4.5', pound: 'M15 9.3A2.5 2.5 0 0 0 10 9.7c0 2 .8 4.8-1.2 6.8H15.5M8.5 12.5h5', yen: 'M8.5 7.5 12 12l3.5-4.5M12 12v4.8M9 12.5h6M9 14.8h6', rupee: 'M8.5 7.5h7M8.5 10.3h7M8.5 7.5h2a2.8 2.8 0 0 1 0 5.6h-2l5 3.7', won: 'M7.5 8l2 8.5L12 10l2.5 6.5 2-8.5M7 12h10', cent: 'M15 9.8A3.5 3.5 0 0 0 12 8.5c-2 0-3.2 1.5-3.2 3.5s1.2 3.5 3.2 3.5a3.5 3.5 0 0 0 3-1.3M12 6.5v11',
  question: 'M9.4 9.4a2.6 2.6 0 1 1 4 2.2c-.9.6-1.4 1-1.4 1.9M12 17v0', exclamation: 'M12 7.5V13M12 16.5v0', 'more-horizontal': 'M8 12v0M12 12v0M16 12v0', 'more-vertical': 'M12 8v0M12 12v0M12 16v0', menu: 'M8 9h8M8 12h8M8 15h8', expand: 'M13 8h3v3M11 16H8v-3M16 8l-3.5 3.5M8 16l3.5-3.5', collapse: 'M12.8 8.2v3h3M11.2 15.8v-3h-3M12.8 11.2 16 8M11.2 12.8 8 16', download: 'M12 7v6.5M9.5 11l2.5 2.5 2.5-2.5M8 16.5h8', upload: 'M12 13.5V7M9.5 9.5 12 7l2.5 2.5M8 16.5h8', refresh: 'M16 12a4 4 0 1 1-1.3-3M15.2 6.5v2.7h-2.7', slash: 'M8.5 15.5l7-7', 'prompt': 'M8.5 9l3 3-3 3M13 15h3', sort: 'M9.5 8v8M7.5 10l2-2 2 2M14.5 16V8M12.5 14l2 2 2-2', filter: 'M7.5 9h9M9.5 12h5M11 15h2', link: 'M10.5 9H9.5a3 3 0 0 0 0 6h1M13.5 9h1a3 3 0 0 1 0 6h-1M10 12h4',
  stop: 'M9.5 9.5h5v5h-5z', next: 'M8.5 8.5v7l5-3.5zM15.5 8.5v7', previous: 'M15.5 8.5v7l-5-3.5zM8.5 8.5v7', forward: 'M7.5 9v6l4-3zM12.5 9v6l4-3z', rewind: 'M16.5 9v6l-4-3zM11.5 9v6l-4-3z', eject: 'M8.5 12.5 12 8l3.5 4.5zM8.5 16h7', record: 'M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0z', male: 'M13.7 13a2.8 2.8 0 1 1-5.6 0 2.8 2.8 0 0 1 5.6 0zM13 11l3-3M13 8h3v3', female: 'M14.8 9.8a2.8 2.8 0 1 1-5.6 0 2.8 2.8 0 0 1 5.6 0zM12 12.6V17M10 15h4', compass: 'M15 9l-2 4-4 2 2-4z', 
};
const named = (prefix, set) => Object.fromEntries(Object.entries(set).map(([k, d]) => [prefix + k, d]));
export const symbols = { Signs: signs, Letters: named('letter-', letters), Numbers: named('number-', numbers) };
export const shapes = {
  circle: '<circle cx="12" cy="12" r="9.5"/>',
  square: '<rect x="3" y="3" width="18" height="18" rx="6"/>',
};
