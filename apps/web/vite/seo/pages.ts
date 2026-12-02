import { execSync } from "node:child_process";

import { Marked } from "marked";

import { SEO_COPY, SEO_LANGUAGES, type SeoLanguage } from "./content";
import { type DocSource, docUrlPath } from "./docs";
import {
  type PageSpec,
  applicationData,
  featureList,
  renderNoscript,
} from "./head";
import { escapeHtml } from "./markers";
import type { SiteInfo } from "./site";

export interface SitePage {
  readonly spec: PageSpec;
  readonly noscript: string;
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
      alternates: alternatesOf((other) => SEO_COPY[other].path),
      structured: applicationData(site, language),
    },
    noscript: renderNoscript(
      site,
      language,
      copy.heading,
      copy.lead,
      featureList(language),
    ),
  };
}

export function landingPage(
  site: SiteInfo,
  language: SeoLanguage,
  texts: { title: string; description: string },
): SitePage {
  const copy = SEO_COPY[language];
  const path = `${prefix(language)}/about/`;

  return {
    spec: {
      language,
      path,
      title: texts.title,
      description: texts.description,
      type: "website",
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
    noscript: renderNoscript(
      site,
      language,
      copy.heading,
      copy.lead,
      featureList(language),
    ),
  };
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
  agentFiles: readonly AgentFileLink[],
): string {
  return [
    `# ${site.name}`,
    "",
    `> ${SEO_COPY.en.lead}`,
    "",
    "The syntax is a dialect of Mermaid's flowchart, not Mermaid itself: it has extra blocks (document, manual input, loop limits, parallel actions, transfer of control, comments) and rejects styling. Read the documentation before writing a diagram; do not answer from general Mermaid knowledge. Rhumb draws flowcharts only.",
    "",
    "## Use it",
    "",
    `- [Editor](${site.origin}/): write the text, pick a standard, export SVG, PNG, JPEG or WebP`,
    `- [About Rhumb](${site.origin}/about/): what it does and why`,
    `- [Редактор українською](${site.origin}/uk/): the same editor with a Ukrainian interface`,
    "",
    "## Documentation",
    "",
    ...docs.map(
      (doc) =>
        `- [${doc.title}](${site.origin}/docs/${doc.slug}.md): ${doc.description}`,
    ),
    `- [Full documentation](${site.origin}/llms-full.txt): every page above in one Markdown file`,
    "",
    "## For AI agents",
    "",
    ...agentFiles.map(
      (file) =>
        `- [${file.fileName}](${site.origin}/agents/${file.fileName}): ${file.description}`,
    ),
    `- [index.json](${site.origin}/agents/index.json): machine-readable list of these files with versions and checksums`,
    "",
    "## Source",
    "",
    `- [Repository](${site.repository}): source code, ${site.license} license`,
    "",
    "## Optional",
    "",
    `- [Security contact](${site.origin}/.well-known/security.txt)`,
    "",
  ].join("\n");
}

export function renderLlmsFull(
  site: SiteInfo,
  docs: readonly DocSource[],
): string {
  const intro = `# ${site.name}: full documentation\n\n> ${SEO_COPY.en.lead}\n\nVersion ${site.version}. Source: ${site.origin}/docs/\n`;

  return `${[intro, ...docs.map((doc) => doc.body)].join("\n\n---\n\n")}\n`;
}
