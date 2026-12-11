import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { type Plugin, type ResolvedConfig } from "vite";

import { swapBlock } from "./seo/markers.ts";

const NOT_FOUND_HEAD = `<title>404 · Rhumb</title>
    <meta name="robots" content="noindex" />`;

/**
 * Static hosts answer an unknown URL with `/404.html` and a real 404 status.
 * The app shell is served there, so the client can draw its own not-found page
 * and search engines still see the right status. The copy says `noindex` and
 * carries none of the pages' canonical links or content.
 */
export function notFoundShell(): Plugin {
  let outDir = "";

  return {
    name: "rhumb:not-found-shell",
    apply: "build",
    configResolved(config: ResolvedConfig) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const shell = readFileSync(path.join(outDir, "index.html"), "utf8");

      writeFileSync(
        path.join(outDir, "404.html"),
        swapBlock(swapBlock(shell, "head", NOT_FOUND_HEAD), "root", ""),
      );
    },
  };
}
