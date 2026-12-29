import { execSync } from "node:child_process";

import { Marked } from "marked";

import { SEO_COPY, SEO_LANGUAGES, type SeoLanguage } from "./content.ts";
import { type DocSource, docUrlPath } from "./docs.ts";
import { type PageSpec, applicationData } from "./head.ts";
import {
  absoluteLinks,
  docMarkdown,
  docMarkdownPath,
  markdownPath,
  overviewMarkdown,
} from "./markdown.ts";
import { escapeHtml } from "./markers.ts";
import type { SiteInfo } from "./site.ts";

export interface SitePage {
  readonly spec: PageSpec;
  readonly noscript: string;
  readonly markdown: { readonly path: string; readonly content: string };
}

function prefix(language: SeoLanguage): string {
  return language === "en" ? "" : `/${language}`;
}

function alternatesOf(
  path: (language: SeoLanguage) => string,
): PageSpec["alternates"] {
  return SEO_LANGUAGES.map((language) => ({ language, path: path(language) }));
}

export function editorPage(site: SiteInfo, language: SeoLanguage): SitePage {
  const copy = SEO_COPY[language];

  return {
    spec: {
      language,
      path: copy.path,
      title: copy.title,
      description: copy.description,
      type: "website",
      markdown: markdownPath(language, "index.md"),
      alternates: alternatesOf((other) => SEO_COPY[other].path),
      structured: applicationData(site, language),
    },
    noscript: readable(site, language),
    markdown: {
      path: markdownPath(language, "index.md"),
      content: overviewMarkdown(site, language),
    },
  };
}

export function landingPage(
  site: SiteInfo,
  language: SeoLanguage,
  texts: { title: string; description: string },
): SitePage {
  const path = `${prefix(language)}/about/`;

  return {
    spec: {
      language,
      path,
      title: texts.title,
      description: texts.description,
      type: "website",
      markdown: markdownPath(language, "about.md"),
      alternates: alternatesOf((other) => `${prefix(other)}/about/`),
      structured: {
        "@type": "AboutPage",
        url: `${site.origin}${path}`,
        name: texts.title,
        description: texts.description,
        inLanguage: language,
        isPartOf: { "@id": `${site.origin}/#website` },
        about: { "@id": `${site.origin}/#app` },
      },
    },
    noscript: readable(site, language),
    markdown: {
      path: markdownPath(language, "about.md"),
      content: overviewMarkdown(site, language),
    },
  };
}

export function legalPage(site: SiteInfo, doc: DocSource): SitePage {
  const pathOf = (language: SeoLanguage): string =>
    `${prefix(language)}/${doc.slug}/`;
  const path = pathOf(doc.language);
  const title = `${doc.title} · ${site.name}`;
  const file = markdownPath(doc.language, `${doc.slug}.md`);

  return {
    spec: {
      language: doc.language,
      path,
      title,
      description: doc.description,
      type: "website",
      markdown: file,
      alternates: alternatesOf(pathOf),
      structured: {
        "@type": "WebPage",
        url: `${site.origin}${path}`,
        name: title,
        description: doc.description,
        inLanguage: doc.language,
        isPartOf: { "@id": `${site.origin}/#website` },
      },
    },
    noscript: `<noscript><main>${markdown(doc.body)}</main></noscript>`,
    markdown: { path: file, content: `${doc.body}\n` },
  };
}

function readable(site: SiteInfo, language: SeoLanguage): string {
  const copy = SEO_COPY[language];
  const body = markdown(overviewMarkdown(site, language));

  return `<noscript><main>${body}<p><a href="${prefix(language)}/docs/">${escapeHtml(copy.docsLabel)}</a> · <a href="${site.repository}">GitHub</a></p><p><strong>${escapeHtml(copy.noscript)}</strong></p></main></noscript>`;
}

function markdown(source: string): string {
  return new Marked({ gfm: true }).parse(source, { async: false });
}

export function docPage(
  site: SiteInfo,
  doc: DocSource,
  titleOf: (title: string) => string,
): SitePage {
  const path = docUrlPath(doc.language, doc.slug);
  const title = titleOf(doc.title);

  return {
    spec: {
      language: doc.language,
      path,
      title,
      description: doc.description,
      type: "article",
      markdown: docMarkdownPath(doc.language, doc.slug),
      alternates: alternatesOf((other) => docUrlPath(other, doc.slug)),
      structured: [
        {
          "@type": "TechArticle",
          headline: doc.title,
          description: doc.description,
          url: `${site.origin}${path}`,
          inLanguage: doc.language,
          softwareVersion: site.version,
          author: { "@id": `${site.origin}/#author` },
          isPartOf: { "@id": `${site.origin}/#website` },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Rhumb",
              item: `${site.origin}${SEO_COPY[doc.language].path}`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: doc.title,
              item: `${site.origin}${path}`,
            },
          ],
        },
      ],
    },
    noscript: `<noscript><main>${markdown(doc.body)}<p><a href="${SEO_COPY[doc.language].path}">Rhumb</a> · <a href="${prefix(doc.language)}/docs/">${escapeHtml(SEO_COPY[doc.language].docsLabel)}</a></p><p><strong>${escapeHtml(SEO_COPY[doc.language].noscript)}</strong></p></main></noscript>`,
    markdown: {
      path: docMarkdownPath(doc.language, doc.slug),
      content: docMarkdown(
        site,
        doc.language,
        doc.slug,
        doc.title,
        doc.description,
        doc.body,
      ),
    },
  };
}

export function lastModified(cwd: string): string {
  try {
    return execSync("git log -1 --format=%cs", {
      cwd,
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function renderSitemap(
  site: SiteInfo,
  pages: readonly SitePage[],
  lastmod: string,
): string {
  const entries = pages.map(({ spec }) => {
    const alternates = spec.alternates
      .map(
        (alternate) =>
          `    <xhtml:link rel="alternate" hreflang="${alternate.language}" href="${site.origin}${alternate.path}" />`,
      )
      .join("\n");

    return `  <url>\n    <loc>${site.origin}${spec.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
}

export interface AgentFileLink {
  readonly fileName: string;
  readonly description: string;
}

export function renderLlmsTxt(
  site: SiteInfo,
  docs: readonly DocSource[],
  ukrainian: readonly DocSource[],
  agentFiles: readonly AgentFileLink[],
): string {
  const doc = (item: DocSource): string =>
    `- [${item.title}](${site.origin}${docMarkdownPath(item.language, item.slug)}): ${item.description}`;

  return [
    `# ${site.name}`,
    "",
    `> ${SEO_COPY.en.lead}`,
    "",
    "The syntax is a dialect of Mermaid's flowchart, not Mermaid itself: it has extra blocks (document, manual input, loop limits, parallel actions, transfer of control, comments) and rejects styling. Read the documentation before writing a diagram; do not answer from general Mermaid knowledge. Rhumb draws flowcharts only.",
    "",
    "Every page of this site also exists as Markdown: add `.md` to a documentation address (`/docs/blocks/` becomes `/docs/blocks.md`), or send `Accept: text/markdown` to the page.",
    "",
    "## Use it",
    "",
    `- [Editor](${site.origin}/): write the text, pick a standard, export SVG, PNG, JPEG or WebP`,
    `- [About Rhumb](${site.origin}/about.md): what it does and why, as Markdown`,
    "",
    "## Documentation",
    "",
    ...docs.map(doc),
    `- [Full documentation](${site.origin}/llms-full.txt): every page above in one Markdown file`,
    "",
    "## For AI agents",
    "",
    ...agentFiles.map(
      (file) =>
        `- [${file.fileName}](${site.origin}/agents/${file.fileName}): ${file.description}`,
    ),
    `- [index.json](${site.origin}/agents/index.json): machine-readable list of these files with versions and checksums`,
    `- [Skill discovery index](${site.origin}/.well-known/agent-skills/index.json): the skill as \`SKILL.md\` with its references, for installers`,
    "",
    "## Source",
    "",
    `- [Repository](${site.repository}): source code, ${site.license} license`,
    "",
    "## Optional",
    "",
    `- [Security contact](${site.origin}/.well-known/security.txt)`,
    `- [Редактор українською](${site.origin}/uk/): the editor with a Ukrainian interface`,
    ...ukrainian.map(doc),
    "",
  ].join("\n");
}

export function renderLlmsFull(
  site: SiteInfo,
  docs: readonly DocSource[],
): string {
  const intro = `# ${site.name}: full documentation\n\n> ${SEO_COPY.en.lead}\n\nVersion ${site.version}. Source: ${site.origin}/docs/\n`;

  return `${[intro, ...docs.map((doc) => absoluteLinks(doc.body, site, "en"))].join("\n\n---\n\n")}\n`;
}
