import { SEO_COPY, SITE_TEXT, type SeoLanguage } from "./content.ts";
import { docUrlPath } from "./docs.ts";
import type { SiteInfo } from "./site.ts";

const FILE_LINK =
  /\]\((\/(?:llms(?:-full)?\.txt|agents\/[^)\s]*|\.well-known\/[^)\s]*))\)/g;
const DOC_LINK = /\]\(\/docs\/([^)#\s]*)(#[^)\s]*)?\)/g;

function prefixOf(language: SeoLanguage): string {
  return language === "en" ? "" : `/${language}`;
}

export function markdownPath(language: SeoLanguage, name: string): string {
  return `${prefixOf(language)}/${name}`;
}

export function docMarkdownPath(language: SeoLanguage, slug: string): string {
  return `${prefixOf(language)}/docs/${slug}.md`;
}

export function absoluteLinks(
  body: string,
  site: SiteInfo,
  language: SeoLanguage,
): string {
  return body
    .replace(DOC_LINK, (_match, rest: string, hash: string | undefined) => {
      const slug = rest.replace(/\/$/, "") || "index";

      return `](${site.origin}${docMarkdownPath(language, slug)}${hash ?? ""})`;
    })
    .replace(FILE_LINK, (_match, file: string) => `](${site.origin}${file})`);
}

export function withFrontMatter(
  fields: Readonly<Record<string, string>>,
  body: string,
): string {
  const lines = Object.entries(fields).map(
    ([key, value]) => `${key}: ${JSON.stringify(value)}`,
  );

  return `---\n${lines.join("\n")}\n---\n\n${body}\n`;
}

export function docMarkdown(
  site: SiteInfo,
  language: SeoLanguage,
  slug: string,
  title: string,
  description: string,
  body: string,
): string {
  return withFrontMatter(
    {
      title,
      description,
      url: `${site.origin}${docUrlPath(language, slug)}`,
      language,
      version: site.version,
    },
    absoluteLinks(body, site, language),
  );
}

export function overviewMarkdown(
  site: SiteInfo,
  language: SeoLanguage,
): string {
  const copy = SEO_COPY[language];
  const text = SITE_TEXT[language];
  const principles = Object.values(text.principles.items);
  const lines = [
    `# ${copy.heading}`,
    "",
    copy.lead,
    "",
    `## ${copy.featuresHeading}`,
    "",
    ...copy.features.map((feature) => `- ${feature}`),
    "",
    `## ${text.editor.label}`,
    "",
    text.editor.text,
    "",
    `## ${text.blocks.label}`,
    "",
    text.blocks.text,
    "",
    `## ${text.standards.label}`,
    "",
    text.standards.text,
    "",
    `## ${text.principles.label}`,
    "",
    ...principles.map((item) => `- **${item.title}.** ${item.text}`),
    "",
    `## ${text.agents.label}`,
    "",
    text.agents.text,
    "",
    `- [${copy.docsLabel}](${site.origin}${docMarkdownPath(language, "index")})`,
    `- [llms.txt](${site.origin}/llms.txt)`,
    `- [${SEO_COPY[language].path === "/" ? "Source code" : "Вихідний код"}](${site.repository})`,
  ];

  return `${lines.join("\n")}\n`;
}
