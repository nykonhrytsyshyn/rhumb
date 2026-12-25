import { describe, expect, it } from "vitest";

import { ActionRegistry } from "@shared/agent";

import { docsActions, parseDocsIndex } from "./docs-actions";

const LLMS = `# Rhumb

## Documentation

- [Blocks](https://rhumb.nykon.me/docs/blocks.md): All 22 blocks.
- [Rhumb documentation](https://rhumb.nykon.me/docs/index.md): Overview.
- [Full documentation](https://rhumb.nykon.me/llms-full.txt): everything
- [Editor](https://rhumb.nykon.me/): the app

## Optional

- [Блоки](https://rhumb.nykon.me/uk/docs/blocks.md): Усі блоки.
`;

describe("parseDocsIndex", () => {
  it("reads the English pages from llms.txt", () => {
    expect(parseDocsIndex(LLMS)).toEqual([
      { slug: "blocks", title: "Blocks", description: "All 22 blocks." },
      { slug: "index", title: "Rhumb documentation", description: "Overview." },
    ]);
  });
});

describe("docs actions", () => {
  const request = (input: string): Promise<Response> =>
    Promise.resolve(
      input === "/llms.txt"
        ? new Response(LLMS)
        : input === "/docs/blocks.md"
          ? new Response('---\ntitle: "Blocks"\n---\n\n# Blocks\n\nText')
          : new Response("", { status: 404 }),
    );
  const registry = new ActionRegistry();

  registry.register(...docsActions(request));

  it("lists and reads pages without the front matter", async () => {
    expect((await registry.invoke("docs_list", {})).ok).toBe(true);
    expect(await registry.invoke("docs_read", { slug: "blocks" })).toEqual({
      ok: true,
      value: "# Blocks\n\nText",
    });
  });

  it("refuses a slug that is not a page name and reports a missing page", async () => {
    expect((await registry.invoke("docs_read", { slug: "../x" })).ok).toBe(
      false,
    );
    expect((await registry.invoke("docs_read", { slug: "nope" })).ok).toBe(
      false,
    );
  });
});
