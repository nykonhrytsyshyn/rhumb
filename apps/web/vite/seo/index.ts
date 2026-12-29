import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import type { Plugin } from "vite";

import { loadKit } from "../agent-kit.ts";
import { SEO_LANGUAGES, SITE_TEXT, type SeoLanguage } from "./content.ts";
import { type DocSource, readDocs } from "./docs.ts";
import { renderHead } from "./head.ts";
import { swapBlock, wrap } from "./markers.ts";
import {
  type SitePage,
  docPage,
  editorPage,
  landingPage,
  lastModified,
  legalPage,
  renderLlmsFull,
  renderLlmsTxt,
  renderSitemap,
} from "./pages.ts";
import { readSite } from "./site.ts";

const HEAD_PLACEHOLDER = "<!--seo:head-->";
const ROOT_PLACEHOLDER = "<!--seo:root-->";

const AGENT_FILE_NOTES: Readonly<Record<string, string>> = {
  diagramsSkill:
    "agent skill (zip) that teaches an assistant to write Rhumb diagrams",
  diagramsPrompt: "the whole guide as one prompt, for agents without skills",
  diagramsPromptShort: "short cheat sheet as a prompt",
};

function allPages(
  webRoot: string,
  site: ReturnType<typeof readSite>,
): {
  readonly pages: readonly SitePage[];
  readonly docs: readonly DocSource[];
  readonly ukrainian: readonly DocSource[];
} {
  const docsByLanguage = new Map<SeoLanguage, readonly DocSource[]>(
    SEO_LANGUAGES.map((language) => [language, readDocs(webRoot, language)]),
  );
  const pages = SEO_LANGUAGES.flatMap((language) => [
    editorPage(site, language),
    landingPage(site, language, {
      title: SITE_TEXT[language].meta.landingTitle,
      description: SITE_TEXT[language].meta.landingDescription,
    }),
    ...readDocs(webRoot, language, "legal").map((doc) => legalPage(site, doc)),
    ...(docsByLanguage.get(language) ?? []).map((doc) =>
      docPage(site, doc, (title) =>
        doc.slug === "index"
          ? title
          : SITE_TEXT[language].meta.docsTitle.replace("{title}", title),
      ),
    ),
  ]);

  return {
    pages,
    docs: docsByLanguage.get("en") ?? [],
    ukrainian: docsByLanguage.get("uk") ?? [],
  };
}

/**
 * Search and AI discovery. Every address of the site (the editor, the landing
 * page and each page of the documentation, in each language) gets its own
 * HTML file with its own head, so a host answers it with a real 200 and a
 * crawler sees the right title, canonical link and language. The same step
 * writes the sitemap, `llms.txt`, `llms-full.txt` and the Markdown twins of
 * the documentation pages.
 */
export function seo(): Plugin {
  let root = process.cwd();
  let outDir = "";

  return {
    name: "rhumb:seo",

    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },

    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const site = readSite(root);
        const editor = editorPage(site, "en");

        return html
          .replace(
            HEAD_PLACEHOLDER,
            wrap("head", renderHead(site, editor.spec)),
          )
          .replace(ROOT_PLACEHOLDER, wrap("root", editor.noscript));
      },
    },

    async closeBundle() {
      const site = readSite(root);
      const { pages, docs, ukrainian } = allPages(root, site);
      const shell = readFileSync(path.join(outDir, "index.html"), "utf8");

      for (const page of pages) {
        if (page.spec.path === "/") {
          continue;
        }

        const html = swapBlock(
          swapBlock(shell, "head", renderHead(site, page.spec)),
          "root",
          page.noscript,
        ).replace('<html lang="en">', `<html lang="${page.spec.language}">`);
        const target = path.join(outDir, page.spec.path, "index.html");

        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, html);
      }

      const kit = await loadKit(root);
      const files = new Map<string, string>([
        [
          "llms.txt",
          renderLlmsTxt(
            site,
            docs,
            ukrainian,
            kit.AGENT_KIT_FILES.map((file) => ({
              fileName: file.fileName,
              description: AGENT_FILE_NOTES[file.id] ?? file.kind,
            })),
          ),
        ],
        ["llms-full.txt", renderLlmsFull(site, docs)],
        ["sitemap.xml", renderSitemap(site, pages, lastModified(root))],
        ...pages.map((page): [string, string] => [
          page.markdown.path.slice(1),
          page.markdown.content,
        ]),
      ]);

      for (const [fileName, content] of files) {
        const target = path.join(outDir, fileName);

        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, content);
      }
    },
  };
}
