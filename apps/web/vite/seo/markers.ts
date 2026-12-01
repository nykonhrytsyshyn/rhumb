/** Wraps generated markup so a later step can replace it in finished HTML. */
export function wrap(name: string, content: string): string {
  return `<!--seo:${name}:start-->${content}<!--seo:${name}:end-->`;
}

/** Replaces what `wrap` marked in an HTML document. */
export function swapBlock(html: string, name: string, content: string): string {
  const pattern = new RegExp(
    `<!--seo:${name}:start-->[\\s\\S]*?<!--seo:${name}:end-->`,
  );

  if (!pattern.test(html)) {
    throw new Error(`The page has no "${name}" block to replace`);
  }

  return html.replace(pattern, () => wrap(name, content));
}

export function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** JSON for a `<script>`: `<` is escaped so the text cannot close the tag. */
export function jsonForScript(value: unknown): string {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}
