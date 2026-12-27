import { type AgentAction, defineAction } from "@shared/agent";

import type { FetchLike } from "../../model/run-agent";

const MAX_PAGE_CHARS = 30_000;
const ENTRY =
  /^- \[([^\]]+)\]\((?:https?:\/\/[^/\s)]+)?\/docs\/([^)\s]+?)\.md\)(?:: (.*))?$/;

export interface DocsEntry {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
}

export function parseDocsIndex(llms: string): readonly DocsEntry[] {
  return llms
    .split("\n")
    .map((line) => ENTRY.exec(line.trim()))
    .filter((match): match is RegExpExecArray => match !== null)
    .map((match) => ({
      slug: match[2] ?? "",
      title: match[1] ?? "",
      description: match[3] ?? "",
    }))
    .filter((entry) => entry.slug !== "" && !entry.slug.includes("/"));
}

function stripFrontMatter(markdown: string): string {
  return markdown.replace(/^---\n[\s\S]*?\n---\n+/, "");
}

export function docsActions(
  request: FetchLike = (input, init) => fetch(input, init),
): readonly AgentAction[] {
  const text = async (path: string): Promise<string> => {
    const response = await request(path, {});

    if (!response.ok) {
      throw new Error(
        `${path} answered with status ${String(response.status)}`,
      );
    }

    return response.text();
  };

  return [
    defineAction({
      name: "docs_list",
      description:
        "Lists the pages of Rhumb's documentation (slug, title, what it covers). Read the ones you need with docs_read.",
      risk: "read",
      input: { type: "object" },
      run: async () => parseDocsIndex(await text("/llms.txt")),
    }),

    defineAction<{ slug: string; language?: "en" | "uk" }, unknown>({
      name: "docs_read",
      description:
        "Returns a page of the documentation as Markdown. `slug` comes from docs_list. The Ukrainian pages are under language `uk`.",
      risk: "read",
      input: {
        type: "object",
        required: ["slug"],
        properties: {
          slug: { type: "string", minLength: 1, maxLength: 80 },
          language: { type: "string", enum: ["en", "uk"] },
        },
      },
      run: async ({ slug, language }) => {
        if (!/^[a-z0-9-]+$/.test(slug)) {
          throw new Error("`slug` is a name from docs_list, such as blocks");
        }

        const body = stripFrontMatter(
          await text(`${language === "uk" ? "/uk" : ""}/docs/${slug}.md`),
        );

        return body.length > MAX_PAGE_CHARS
          ? `${body.slice(0, MAX_PAGE_CHARS)}\n... [cut]`
          : body;
      },
    }),
  ];
}
