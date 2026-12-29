export interface Assets {
  readonly fetch: (request: Request) => Promise<Response>;
}

const LANGUAGE_PREFIX = /^\/uk(?=\/|$)/;

export function wantsMarkdown(accept: string | null): boolean {
  if (accept === null) {
    return false;
  }

  let markdown = 0;
  let html = 0;

  for (const part of accept.split(",")) {
    const [type = "", ...parameters] = part.trim().split(";");
    const quality = parameters
      .map((parameter) => /^\s*q\s*=\s*([\d.]+)\s*$/.exec(parameter)?.[1])
      .find((value) => value !== undefined);
    const weight = quality === undefined ? 1 : Number(quality);

    if (type.trim() === "text/markdown") {
      markdown = Math.max(markdown, weight);
    } else if (
      type.trim() === "text/html" ||
      type.trim() === "application/xhtml+xml"
    ) {
      html = Math.max(html, weight);
    }
  }

  return markdown > 0 && markdown >= html;
}

export function markdownPathFor(address: string): string | undefined {
  if (/\.[a-z0-9]+$/i.test(address)) {
    return undefined;
  }

  const pathname = address.endsWith("/") ? address : `${address}/`;

  const prefix = LANGUAGE_PREFIX.test(pathname) ? "/uk" : "";
  const rest = pathname.replace(LANGUAGE_PREFIX, "") || "/";

  if (rest === "/") {
    return `${prefix}/index.md`;
  }

  const page = /^\/(about|privacy|terms|license)\/$/.exec(rest)?.[1];

  if (page !== undefined) {
    return `${prefix}/${page}.md`;
  }

  if (rest === "/docs/") {
    return `${prefix}/docs/index.md`;
  }

  const doc = /^\/docs\/([^/]+)\/$/.exec(rest);

  return doc?.[1] === undefined ? undefined : `${prefix}/docs/${doc[1]}.md`;
}

/**
 * Answers a page request with its Markdown twin when the caller asks for
 * Markdown. Returns `undefined` to leave the request to whatever serves pages.
 */
export async function negotiate(
  request: Request,
  assets: Assets,
): Promise<Response | undefined> {
  const url = new URL(request.url);
  const target =
    request.method === "GET" || request.method === "HEAD"
      ? markdownPathFor(url.pathname)
      : undefined;

  if (target === undefined || !wantsMarkdown(request.headers.get("Accept"))) {
    return undefined;
  }

  const file = await assets.fetch(new Request(new URL(target, url), request));

  if (!file.ok) {
    return undefined;
  }

  const headers = new Headers(file.headers);

  headers.set("Content-Type", "text/markdown; charset=utf-8");
  headers.set("Vary", "Accept");
  headers.set(
    "Cache-Control",
    "public, max-age=3600, stale-while-revalidate=600",
  );
  headers.set("Content-Location", target);

  return new Response(request.method === "HEAD" ? null : file.body, {
    status: 200,
    headers,
  });
}

/**
 * Marks a page response as varying with `Accept`, so caches keep both forms
 * apart.
 */
export function varyOnAccept(request: Request, page: Response): Response {
  if (
    (request.method !== "GET" && request.method !== "HEAD") ||
    markdownPathFor(new URL(request.url).pathname) === undefined
  ) {
    return page;
  }

  const headers = new Headers(page.headers);
  headers.append("Vary", "Accept");

  return new Response(page.body, { status: page.status, headers });
}
