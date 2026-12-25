export const INDEX_SLUG = "index";

/** The address of a page of the documentation, without a language prefix. */
export function docPath(slug: string): string {
  return slug === INDEX_SLUG ? "/docs/" : `/docs/${slug}/`;
}

/** The slug in the parameters of a route, or the index when there is none. */
export function slugFromParams(params: unknown): string {
  if (typeof params === "object" && params !== null && "slug" in params) {
    return typeof params.slug === "string" ? params.slug : INDEX_SLUG;
  }

  return INDEX_SLUG;
}
