import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import type { SeoLanguage } from "./content.ts";

export interface DocSource {
  readonly language: SeoLanguage;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly group: string;
  readonly order: number;
  readonly body: string;
}

const FRONT_MATTER = /^---\n([\s\S]*?)\n---\n/;

function value(raw: string): string | number {
  try {
    const parsed: unknown = JSON.parse(raw);

    return typeof parsed === "string" || typeof parsed === "number"
      ? parsed
      : raw;
  } catch {
    return raw;
  }
}

export function parseDoc(
  language: SeoLanguage,
  slug: string,
  source: string,
): DocSource {
  const match = FRONT_MATTER.exec(source);
  const fields = new Map<string, string | number>();

  for (const line of (match?.[1] ?? "").split("\n")) {
    const colon = line.indexOf(":");

    if (colon > 0) {
      fields.set(
        line.slice(0, colon).trim(),
        value(line.slice(colon + 1).trim()),
      );
    }
  }

  const text = (key: string): string => String(fields.get(key) ?? "");
  const order = fields.get("order");

  return {
    language,
    slug,
    title: text("title") || slug,
    description: text("description"),
    group: text("group"),
    order: typeof order === "number" ? order : 0,
    body: source.slice(match?.[0].length ?? 0).trim(),
  };
}

export function readDocs(
  webRoot: string,
  language: SeoLanguage,
  folder: "docs" | "legal" = "docs",
): readonly DocSource[] {
  const dir = path.join(webRoot, "locales", language, folder);

  return readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) =>
      parseDoc(
        language,
        name.replace(/\.md$/, ""),
        readFileSync(path.join(dir, name), "utf8"),
      ),
    )
    .sort((a, b) => a.order - b.order);
}

export function docUrlPath(language: SeoLanguage, slug: string): string {
  const prefix = language === "en" ? "" : `/${language}`;

  return slug === "index" ? `${prefix}/docs/` : `${prefix}/docs/${slug}/`;
}
