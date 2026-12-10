/**
 * How far below the line a text sits, as a part of its font size, when its
 * middle (not its baseline) is on the line: about half of the distance between
 * the ascent and the descent of a sans-serif font.
 */
const CENTRE_SHIFT = "0.35em";

const CENTRED_GROUP =
  /<g\b[^>]*\bdominant-baseline="central"[^>]*>[\s\S]*?<\/g>/g;

/**
 * resvg does not read `dominant-baseline`, so text that the drawing centres
 * with `dominant-baseline="central"` would sit on its baseline instead: a
 * third of the font size too high. The shift is made by hand for such text.
 * The SVG that people get stays as it is, since browsers read the attribute.
 */
export function centreText(svg: string): string {
  return svg.replace(CENTRED_GROUP, (group) =>
    group.replace(/<tspan\b(?![^>]*\sdy=)/g, `<tspan dy="${CENTRE_SHIFT}"`),
  );
}
