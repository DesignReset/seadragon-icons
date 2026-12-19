export interface IconOptions {
  /** Width and height: a number of pixels, or any CSS length such as "1em". Default 24. */
  size?: number | string;
  /** Line thickness for line duotone icons. Default 1.5. Bold icons ignore it. */
  stroke?: number | string;
  /** Classes to add to the svg element. */
  class?: string;
  /** A name for screen readers. Without one the icon is hidden from them. */
  title?: string;
}

export interface IconsOptions extends IconOptions {
  /** The icons the page may use, by their import name: { home, fileCheck }. */
  icons: Record<string, string>;
  /** Where to look for [data-seadragon-icon] elements. Default: the whole document. */
  root?: ParentNode;
}

/** Returns the icon's SVG text with another size, stroke, class or title. */
export function icon(svg: string, options?: IconOptions): string;

/** Fills every [data-seadragon-icon] element with its icon. Returns the elements it filled. */
export function Icons(options: IconsOptions): HTMLElement[];
