import { useEffect } from "react";

export interface PageMeta {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly language: string;
}

function setMeta(
  selector: string,
  create: () => HTMLElement,
  attr: string,
  value: string,
): void {
  const element =
    document.head.querySelector<HTMLElement>(selector) ?? create();

  element.setAttribute(attr, value);

  if (!element.isConnected) {
    document.head.append(element);
  }
}

function metaTag(
  attribute: "name" | "property",
  key: string,
  value: string,
): void {
  setMeta(
    `meta[${attribute}="${key}"]`,
    () => {
      const element = document.createElement("meta");

      element.setAttribute(attribute, key);

      return element;
    },
    "content",
    value,
  );
}

/**
 * Keeps the head in step with the page on screen. The built pages already
 * carry the right head for their address; this covers moving between pages
 * without a reload.
 */
export function usePageMeta({
  title,
  description,
  path,
  language,
}: PageMeta): void {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = language;
    metaTag("name", "description", description);
    metaTag(
      "name",
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1",
    );
    metaTag("property", "og:title", title);
    metaTag("property", "og:description", description);
    metaTag("property", "og:url", `${window.location.origin}${path}`);
    metaTag("name", "twitter:title", title);
    metaTag("name", "twitter:description", description);
    setMeta(
      'link[rel="canonical"]',
      () => {
        const link = document.createElement("link");

        link.rel = "canonical";

        return link;
      },
      "href",
      `${window.location.origin}${path}`,
    );
  }, [title, description, path, language]);
}
